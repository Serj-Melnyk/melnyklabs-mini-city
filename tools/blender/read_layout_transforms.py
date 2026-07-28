"""Read user-adjusted Mini City building anchors from the editable .blend.

Usage:

    /Applications/Blender-3.6.app/Contents/MacOS/Blender --background \
      art/blender/melnyklabs-mini-city-layout.blend \
      --python tools/blender/read_layout_transforms.py

The script is intentionally read-only. It prints JSON describing the exact
Three.js coordinates and R3F scale values that should be reviewed before they
are transferred to src/data/locations.ts.
"""

import json

import bpy


BUILDING_ANCHOR_TYPE = "building-anchor"
CROSSWALK_ANCHOR_TYPE = "crosswalk-anchor"
BENCH_ANCHOR_TYPE = "bench-anchor"
TREE_ANCHOR_TYPE = "tree-anchor"


def blender_to_web(location):
    """Convert an anchor's Blender-local X/Y/Z back to Three.js X/Y/Z."""
    return (location.x, location.z, -location.y)


def serialise_anchor(anchor):
    position = blender_to_web(anchor.location)
    # The layout scene maps React X/Z ground scale to Blender X/Y and React
    # vertical scale to Blender Z. Average the two horizontal values only to
    # retain the current scalar modelScale contract; report any non-uniform
    # change explicitly so it can be reviewed rather than silently lost.
    horizontal_scale = (anchor.scale.x + anchor.scale.y) / 2
    web_scale = (anchor.scale.x, anchor.scale.z, anchor.scale.y)

    return {
        "name": anchor.name,
        "id": anchor.get("melnyklabs_id"),
        "position": [round(value, 5) for value in position],
        "rotationY": round(anchor.rotation_euler.z, 5),
        "modelScale": round(horizontal_scale, 5),
        "modelScaleY": round(anchor.scale.z, 5),
        "threeScale": [round(value, 5) for value in web_scale],
        "nonUniformHorizontalScale": abs(anchor.scale.x - anchor.scale.y) > 0.0001,
    }


def serialise_street_anchor(anchor):
    position = blender_to_web(anchor.location)
    return {
        "name": anchor.name,
        "index": anchor.get("melnyklabs_index"),
        "position": [round(value, 5) for value in position],
        "rotationY": round(anchor.rotation_euler.z, 5),
    }


def main():
    anchors = sorted(
        (obj for obj in bpy.data.objects if obj.get("melnyklabs_type") == BUILDING_ANCHOR_TYPE),
        key=lambda anchor: anchor.name,
    )
    if len(anchors) != 6:
        raise RuntimeError(
            f"Expected six editable building anchors, found {len(anchors)}. "
            "Do not import transforms until the scene structure is restored."
        )

    payload = {
        "format": "melnyklabs-mini-city-layout/v1",
        "count": len(anchors),
        "buildings": [serialise_anchor(anchor) for anchor in anchors],
        "crosswalks": [
            serialise_street_anchor(anchor)
            for anchor in sorted(
                (obj for obj in bpy.data.objects if obj.get("melnyklabs_type") == CROSSWALK_ANCHOR_TYPE),
                key=lambda anchor: anchor.get("melnyklabs_index"),
            )
        ],
        "benches": [
            serialise_street_anchor(anchor)
            for anchor in sorted(
                (obj for obj in bpy.data.objects if obj.get("melnyklabs_type") == BENCH_ANCHOR_TYPE),
                key=lambda anchor: anchor.get("melnyklabs_index"),
            )
        ],
        "trees": [
            serialise_street_anchor(anchor)
            for anchor in sorted(
                (obj for obj in bpy.data.objects if obj.get("melnyklabs_type") == TREE_ANCHOR_TYPE),
                key=lambda anchor: anchor.get("melnyklabs_index"),
            )
        ],
    }
    print("MELNYKLABS_LAYOUT_TRANSFORMS")
    print(json.dumps(payload, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
