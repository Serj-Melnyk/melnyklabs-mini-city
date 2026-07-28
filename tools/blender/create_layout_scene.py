"""Create an editable Blender layout file for MelnykLabs Mini City.

This file deliberately imports the same independent GLB assets that power the
React Three Fiber scene.  Each building is parented to an explicit `MOVE__*`
empty so a designer can move or rotate the six physical locations without
touching the individual façade meshes.  The anchors use Blender's Z-up axes:

    Three.js (x, y, z) -> Blender (x, -z, y)

The root `CITY_SCENE_ROOT` accounts for the -0.5 Y offset that the website
applies around its world.  Keep that root and the locked ground collection in
place; edit only the six anchors in `01_BUILDINGS__MOVE_THESE`.

Run from the repository root:

    /Applications/Blender-3.6.app/Contents/MacOS/Blender \
      --factory-startup --background \
      --python tools/blender/create_layout_scene.py
"""

from pathlib import Path
import math

import bpy
from mathutils import Vector


ROOT = Path(__file__).resolve().parents[2]
MODELS = ROOT / "public" / "assets" / "models"
OUTPUT = ROOT / "art" / "blender" / "melnyklabs-mini-city-layout.blend"
REFERENCE_IMAGE = Path("/Users/serhii/Desktop/Screenshots/Ref.png")


# These are the approved React coordinates in src/data/locations.ts.  Keep the
# mapping here intentionally explicit, so a later import can hand the artist's
# adjusted anchor transforms back to the data file without reverse-engineering
# meshes or inferred bounds.
BUILDINGS = [
    {
        "name": "Developer Studio",
        "id": "about",
        "asset": "developer-studio.glb",
        "position": (0.0, 1.8, -7.0),
        "rotation_y": 0.0,
        "scale": (1.18, 1.18, 1.18),
        "footprint": (4.3, 2.9),
    },
    {
        "name": "Project District 1",
        "id": "district-1",
        "asset": "project-district-one.glb",
        "position": (-6.7, 1.4, -5.55),
        "rotation_y": math.atan2(6.7, 5.55),
        "scale": (1.04, 1.04, 1.04),
        "footprint": (3.0, 2.4),
    },
    {
        "name": "Project District 3",
        "id": "projects",
        "asset": "project-district.glb",
        "position": (7.0, 1.15, -5.55),
        "rotation_y": -0.48,
        "scale": (1.16, 1.16, 1.16),
        "footprint": (3.2, 3.7),
    },
    {
        "name": "Innovation Lab",
        "id": "lab",
        "asset": "innovation-lab.glb",
        "position": (-6.9, 1.0, 4.1),
        "rotation_y": 0.78,
        "scale": (0.95, 0.95, 0.95),
        "footprint": (3.4, 2.4),
    },
    {
        "name": "Service Garage",
        "id": "services",
        "asset": "service-garage.glb",
        "position": (6.7, 0.9, 3.3),
        "rotation_y": 0.12,
        "scale": (0.9, 0.9, 0.9),
        "footprint": (3.0, 2.4),
    },
    {
        "name": "Contact Station",
        "id": "contact",
        "asset": "contact-station.glb",
        "position": (0.4, 0.97, 6.8),
        "rotation_y": 0.38,
        "scale": (0.76, 0.76, 0.76),
        "footprint": (2.85, 2.35),
    },
]

PALETTE = {
    "platform_lower": (0.020, 0.033, 0.070, 1),
    "platform_mid": (0.055, 0.073, 0.130, 1),
    "platform_top": (0.102, 0.118, 0.183, 1),
    "road": (0.070, 0.083, 0.130, 1),
    "plaza": (0.300, 0.282, 0.335, 1),
    "sidewalk": (0.430, 0.400, 0.440, 1),
    "green": (0.205, 0.250, 0.158, 1),
    "curb": (0.600, 0.555, 0.550, 1),
    "line": (0.830, 0.790, 0.720, 1),
    "wood": (0.235, 0.105, 0.055, 1),
    "bench_leg": (0.025, 0.038, 0.078, 1),
    "trunk": (0.165, 0.070, 0.035, 1),
    "foliage": (0.190, 0.255, 0.105, 1),
    "shrub": (0.085, 0.145, 0.052, 1),
    "lamp_pole": (0.022, 0.036, 0.080, 1),
    "lamp_glow": (1.000, 0.650, 0.250, 1),
}

TREE_POSITIONS = [
    (-2.35, -1.55), (2.35, -1.55), (-2.55, 1.05), (2.55, 1.05),
    (-8.0, -4.85), (-5.45, -6.65), (5.5, -6.65), (8.15, -4.55),
    (-9.0, 1.55), (-8.55, -1.85), (8.85, 2.65), (7.4, 4.85),
    (-5.95, 7.15), (-1.45, 8.15), (5.55, 7.15), (-3.55, -6.45),
    (3.45, -6.45), (-7.75, 5.55), (9.2, 4.6),
]

LAMP_POSITIONS = [
    (-1.45, -2.25), (0.0, -2.75), (1.45, -2.25), (-2.75, -0.45),
    (2.75, -0.45), (-2.35, 1.85), (-1.55, 2.5), (1.55, 2.5),
]

BENCH_POSES = [
    (-1.85, -0.95, 0.55), (1.85, -0.95, -0.55),
    (-1.95, 1.2, -0.72), (1.95, 1.2, 0.72),
    (-2.15, 1.85, -0.12), (2.15, 1.85, 0.12),
]

SHRUB_POSITIONS = [
    (-6.85, -6.15), (-5.8, -5.9), (5.75, -5.95), (6.9, -5.75),
    (-9.15, 1.15), (-9.2, 3.25), (8.7, 0.75), (8.7, 2.65),
    (-5.6, 6.9), (-3.1, 7.75), (-0.7, 7.6), (2.2, 7.6),
    (-1.55, -5.6), (-0.55, -5.75), (0.55, -5.75), (1.55, -5.6),
    (-5.35, -4.45), (5.8, -4.15), (7.25, -4.0), (7.95, 3.9),
    (1.5, 8.5),
]

CROSSWALK_ANGLES = (0.5859, 1.6772, 2.6914, 3.5811, 4.6340, 5.7950)


def web_to_blender(value):
    """Convert a Three.js point to Blender's Z-up coordinate system."""
    x, y, z = value
    return (x, -z, y)


def ensure_dir(path):
    path.parent.mkdir(parents=True, exist_ok=True)


def reset_scene():
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    for collection in list(bpy.data.collections):
        bpy.data.collections.remove(collection)
    for block_group in (bpy.data.meshes, bpy.data.curves, bpy.data.materials, bpy.data.cameras, bpy.data.lights):
        for block in list(block_group):
            block_group.remove(block)


def collection(name, parent=None):
    result = bpy.data.collections.new(name)
    (parent or bpy.context.scene.collection).children.link(result)
    return result


def move_to_collection(obj, target):
    for linked_collection in list(obj.users_collection):
        linked_collection.objects.unlink(obj)
    target.objects.link(obj)


def make_material(name, color, roughness=0.88):
    result = bpy.data.materials.new(name)
    result.diffuse_color = color
    result.use_nodes = True
    shader = result.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = color
    shader.inputs["Roughness"].default_value = roughness
    return result


def set_active_collection(target):
    def visit(layer):
        if layer.collection == target:
            return layer
        for child in layer.children:
            found = visit(child)
            if found:
                return found
        return None

    layer = visit(bpy.context.view_layer.layer_collection)
    if layer:
        bpy.context.view_layer.active_layer_collection = layer


def add_box(name, size, location, material, target, rotation_z=0.0, bevel=0.0):
    set_active_collection(target)
    bpy.ops.mesh.primitive_cube_add(location=location, rotation=(0, 0, rotation_z))
    obj = bpy.context.object
    obj.name = name
    obj.dimensions = size
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if material:
        obj.data.materials.append(material)
    if bevel:
        modifier = obj.modifiers.new("Soft edges", "BEVEL")
        modifier.width = bevel
        modifier.segments = 2
        bpy.context.view_layer.objects.active = obj
        bpy.ops.object.modifier_apply(modifier=modifier.name)
    return obj


def add_cylinder(name, radius, depth, location, material, target, vertices=48):
    set_active_collection(target)
    bpy.ops.mesh.primitive_cylinder_add(
        vertices=vertices,
        radius=radius,
        depth=depth,
        location=location,
    )
    obj = bpy.context.object
    obj.name = name
    obj.data.materials.append(material)
    return obj


def add_dodecahedron(name, radius, location, material, target, rotation_z=0.0):
    set_active_collection(target)
    bpy.ops.mesh.primitive_ico_sphere_add(
        subdivisions=1,
        radius=radius,
        location=location,
        rotation=(0, 0, rotation_z),
    )
    obj = bpy.context.object
    obj.name = name
    obj.data.materials.append(material)
    return obj


def add_ring(name, inner_radius, outer_radius, z, material, target, segments=64):
    vertices = []
    faces = []
    for index in range(segments):
        angle = index / segments * math.tau
        for radius in (inner_radius, outer_radius):
            vertices.append((math.sin(angle) * radius, -math.cos(angle) * radius, z))
    for index in range(segments):
        next_index = (index + 1) % segments
        start = index * 2
        next_start = next_index * 2
        faces.append((start, next_start, next_start + 1, start + 1))
    mesh = bpy.data.meshes.new(f"{name}Mesh")
    mesh.from_pydata(vertices, [], faces)
    mesh.materials.append(material)
    obj = bpy.data.objects.new(name, mesh)
    target.objects.link(obj)
    return obj


def add_web_box(name, size, location, material, target, root, rotation_y=0.0, bevel=0.0):
    obj = add_box(
        name,
        (size[0], size[2], size[1]),
        web_to_blender(location),
        material,
        target,
        rotation_z=rotation_y,
        bevel=bevel,
    )
    obj.parent = root
    return obj


def add_web_cylinder(name, radius, depth, location, material, target, root, vertices=12):
    obj = add_cylinder(
        name,
        radius,
        depth,
        web_to_blender(location),
        material,
        target,
        vertices=vertices,
    )
    obj.parent = root
    return obj


def create_streetscape_anchor(root, target, name, location, rotation_y, item_type, index):
    """Create a selectable group pivot for an interactive streetscape item."""
    anchor = bpy.data.objects.new(name, None)
    target.objects.link(anchor)
    anchor.parent = root
    anchor.location = web_to_blender(location)
    anchor.rotation_euler = (0, 0, rotation_y)
    anchor.empty_display_type = "ARROWS"
    anchor.empty_display_size = 0.34
    anchor.color = (0.30, 0.72, 1.0, 1)
    anchor["melnyklabs_type"] = item_type
    anchor["melnyklabs_index"] = index
    return anchor


def add_anchored_web_box(name, size, local_location, material, target, anchor, bevel=0.0):
    """Add a locked visual child that follows a selectable Web-coordinate pivot."""
    obj = add_box(
        name,
        (size[0], size[2], size[1]),
        web_to_blender(local_location),
        material,
        target,
        bevel=bevel,
    )
    obj.parent = anchor
    obj.hide_select = True
    return obj


def add_anchored_dodecahedron(name, radius, local_location, material, target, anchor):
    obj = add_dodecahedron(
        name,
        radius,
        web_to_blender(local_location),
        material,
        target,
    )
    obj.parent = anchor
    obj.hide_select = True
    return obj


def add_platform_outline(name, scale, z, material, target):
    web_outline = [
        (-10.9, 0, -3.3), (-9.2, 0, -7.4), (-4.5, 0, -10.15), (3.35, 0, -10.15),
        (8.65, 0, -7.2), (10.7, 0, -3.05), (10.7, 0, 3.8), (8.35, 0, 7.7),
        (3.1, 0, 9.85), (-4.3, 0, 9.85), (-9.15, 0, 7.1), (-10.85, 0, 2.7),
    ]
    vertices = [(x * scale, -z_web * scale, z) for x, _, z_web in web_outline]
    mesh = bpy.data.meshes.new(f"{name}Mesh")
    mesh.from_pydata(vertices, [], [tuple(range(len(vertices)))])
    mesh.materials.append(material)
    obj = bpy.data.objects.new(name, mesh)
    target.objects.link(obj)
    return obj


def lock_static_collection(target):
    # Blender 3.6 may invalidate the live `all_objects` RNA iterator when a
    # property changes. Materialize it first so this stays safe in background
    # mode as well as in the interactive app.
    for obj in list(target.all_objects):
        obj.hide_select = True


def create_anchor(root, target, building):
    anchor = bpy.data.objects.new(f"MOVE__{building['name'].upper().replace(' ', '_')}", None)
    target.objects.link(anchor)
    anchor.parent = root
    anchor.location = web_to_blender(building["position"])
    anchor.rotation_euler = (0, 0, building["rotation_y"])
    anchor.scale = building["scale"]
    anchor.empty_display_type = "CUBE"
    anchor.empty_display_size = 0.45
    anchor.color = (0.95, 0.58, 0.18, 1)
    anchor["melnyklabs_type"] = "building-anchor"
    anchor["melnyklabs_id"] = building["id"]
    anchor["three_position"] = list(building["position"])
    anchor["three_rotation_y_radians"] = building["rotation_y"]
    anchor["three_model_scale"] = list(building["scale"])
    return anchor


def import_asset(anchor, assets_collection, filename):
    filepath = MODELS / filename
    if not filepath.exists():
        raise FileNotFoundError(f"Missing required model: {filepath}")
    set_active_collection(assets_collection)
    bpy.ops.object.select_all(action="DESELECT")
    bpy.ops.import_scene.gltf(filepath=str(filepath))
    imported = list(bpy.context.selected_objects)
    if not imported:
        raise RuntimeError(f"No Blender objects imported from {filepath}")
    imported_set = set(imported)
    for obj in imported:
        move_to_collection(obj, assets_collection)
    for obj in imported:
        if obj.parent not in imported_set:
            obj.parent = anchor
    return imported


def add_foundation(root, ground_collection, building):
    x, _, z = building["position"]
    width, depth = building["footprint"]
    # Values are in Blender X/Y ground axes after the web -> Blender conversion.
    foundation = add_box(
        f"Foundation__{building['name']}",
        (width + 0.9, depth + 0.9, 0.09),
        (x, -z, 0.015),
        make_material(f"FoundationMat__{building['id']}", PALETTE["green"]),
        ground_collection,
        rotation_z=building["rotation_y"],
        bevel=0.05,
    )
    foundation.parent = root
    foundation["melnyklabs_type"] = "generated-foundation"


def add_streetscape(root, static_target, editable_target, materials):
    """Mirror the React primitive streetscape in the editable Blender guide."""
    for index in range(32):
        angle = index / 32 * math.tau
        add_web_box(
            f"RoadMarker__{index + 1}",
            (0.46, 0.025, 0.055),
            (math.sin(angle) * 4.7, 0.065, math.cos(angle) * 4.7),
            materials["line"],
            static_target,
            root,
            rotation_y=angle,
        )

    for crossing_index, angle in enumerate(CROSSWALK_ANGLES, start=1):
        center = (math.sin(angle) * 4.3, 0.0, math.cos(angle) * 4.3)
        anchor = create_streetscape_anchor(
            root,
            editable_target,
            f"MOVE__CROSSWALK_{crossing_index:02d}",
            center,
            angle,
            "crosswalk-anchor",
            crossing_index,
        )
        for stripe_index, offset in enumerate((-0.4, -0.24, -0.08, 0.08, 0.24, 0.4), start=1):
            add_anchored_web_box(
                f"Crosswalk__{crossing_index}__Stripe_{stripe_index}",
                (1.06, 0.025, 0.14),
                (0.0, 0.095, offset),
                materials["line"],
                editable_target,
                anchor,
            )

    for index, (x, z) in enumerate(TREE_POSITIONS):
        crown_scale = 0.68 + (index % 3) * 0.04 if index < 4 else 0.56 + (index % 3) * 0.04
        anchor = create_streetscape_anchor(
            root,
            editable_target,
            f"MOVE__TREE_{index + 1:02d}",
            (x, 0.0, z),
            index * 0.7,
            "tree-anchor",
            index + 1,
        )
        trunk = add_cylinder(
            f"Tree__{index + 1}__Trunk",
            0.1,
            0.96,
            web_to_blender((0.0, 0.48, 0.0)),
            materials["trunk"],
            editable_target,
            vertices=8,
        )
        trunk.parent = anchor
        trunk.hide_select = True
        add_anchored_dodecahedron(
            f"Tree__{index + 1}__Crown",
            crown_scale,
            (0.0, 1.16, 0.0),
            materials["foliage"],
            editable_target,
            anchor,
        )

    for index, (x, z) in enumerate(LAMP_POSITIONS):
        add_web_cylinder(f"Lamp__{index + 1}__Base", 0.12, 0.05, (x, 0.025, z), materials["bench_leg"], static_target, root, vertices=8)
        add_web_cylinder(f"Lamp__{index + 1}__Pole", 0.05, 1.18, (x, 0.59, z), materials["lamp_pole"], static_target, root, vertices=8)
        add_web_cylinder(f"Lamp__{index + 1}__Bulb", 0.105, 0.18, (x, 1.22, z), materials["lamp_glow"], static_target, root, vertices=10)

    for index, (x, z, rotation) in enumerate(BENCH_POSES):
        anchor = create_streetscape_anchor(
            root,
            editable_target,
            f"MOVE__BENCH_{index + 1:02d}",
            (x, 0.0, z),
            rotation,
            "bench-anchor",
            index + 1,
        )
        add_anchored_web_box(f"Bench__{index + 1}__Seat", (1.0, 0.12, 0.38), (0.0, 0.22, 0.0), materials["wood"], editable_target, anchor, bevel=0.015)
        add_anchored_web_box(
            f"Bench__{index + 1}__Back",
            (1.0, 0.42, 0.1),
            (0.0, 0.45, -0.18),
            materials["wood"], editable_target, anchor, bevel=0.01,
        )
        for direction in (-1, 1):
            add_anchored_web_box(
                f"Bench__{index + 1}__Leg_{direction}",
                (0.08, 0.32, 0.24),
                (0.34 * direction, 0.14, 0.0),
                materials["bench_leg"], editable_target, anchor,
            )

    for index, (x, z) in enumerate(SHRUB_POSITIONS):
        shrub = add_dodecahedron(
            f"Shrub__{index + 1}",
            0.2 * (0.8 + (index % 3) * 0.12),
            web_to_blender((x, 0.2, z)),
            materials["shrub"],
            static_target,
            rotation_z=index * 0.7,
        )
        shrub.parent = root


def add_car(root, assets_collection):
    anchor = bpy.data.objects.new("CAR__NAVIGATION_PREVIEW", None)
    assets_collection.objects.link(anchor)
    anchor.parent = root
    anchor.location = web_to_blender((-2.15, 0.06, 4.18))
    anchor.rotation_euler = (0, 0, math.atan2(-2.15, 4.18))
    anchor.empty_display_type = "SINGLE_ARROW"
    anchor.empty_display_size = 0.7
    imported = import_asset(anchor, assets_collection, "melnyklabs-sports-car.glb")
    # Match NavigationCar.tsx: use a 1.48-unit footprint and sit the asset on
    # its group-local ground plane.  The imported GLB is original geometry.
    bounds = [obj for obj in imported if obj.type == "MESH"]
    if bounds:
        min_x = min((obj.matrix_world @ Vector(corner)).x for obj in bounds for corner in obj.bound_box)
        max_x = max((obj.matrix_world @ Vector(corner)).x for obj in bounds for corner in obj.bound_box)
        min_y = min((obj.matrix_world @ Vector(corner)).y for obj in bounds for corner in obj.bound_box)
        max_y = max((obj.matrix_world @ Vector(corner)).y for obj in bounds for corner in obj.bound_box)
        scale = 1.48 / max(max_x - min_x, max_y - min_y)
        for obj in bounds:
            obj.scale *= scale
    anchor["melnyklabs_type"] = "car-preview"


def add_guide(root, assets_collection):
    anchor = bpy.data.objects.new("GUIDE__PLAZA_PREVIEW", None)
    assets_collection.objects.link(anchor)
    anchor.parent = root
    anchor.location = web_to_blender((0.35, 0.0, 2.12))
    anchor.scale = (0.72, 0.72, 0.72)
    anchor.empty_display_type = "CIRCLE"
    anchor.empty_display_size = 0.35
    import_asset(anchor, assets_collection, "guide-character.glb")
    anchor["melnyklabs_type"] = "guide-preview"


def add_reference_camera(reference_collection):
    set_active_collection(reference_collection)
    bpy.ops.object.camera_add(location=web_to_blender((0.0, 14.2, 21.5)))
    camera = bpy.context.object
    camera.name = "CAMERA__WEBSITE_OVERVIEW"
    camera.data.lens = 59.0
    camera.data.sensor_width = 36.0

    target = bpy.data.objects.new("CAMERA_TARGET__PLAZA", None)
    reference_collection.objects.link(target)
    target.location = web_to_blender((0.0, 0.1, 0.0))
    constraint = camera.constraints.new(type="TRACK_TO")
    constraint.target = target
    constraint.track_axis = "TRACK_NEGATIVE_Z"
    constraint.up_axis = "UP_Y"
    bpy.context.scene.camera = camera

    if REFERENCE_IMAGE.exists():
        image = bpy.data.images.load(str(REFERENCE_IMAGE), check_existing=True)
        image.name = "Reference__Ref.png"
        image.pack()
        camera.data.show_background_images = True
        background = camera.data.background_images.new()
        background.image = image
        background.alpha = 0.36
        background.display_depth = "BACK"
        background.frame_method = "FIT"
    else:
        print(f"Reference image not found; scene still created: {REFERENCE_IMAGE}")


def add_light(reference_collection):
    set_active_collection(reference_collection)
    bpy.ops.object.light_add(type="AREA", location=(2.5, -8.0, 12.0))
    key = bpy.context.object
    key.name = "LIGHT__WARM_KEY"
    key.data.energy = 850
    key.data.shape = "DISK"
    key.data.size = 8.0

    target = bpy.data.objects.new("LIGHT_TARGET__PLAZA", None)
    reference_collection.objects.link(target)
    target.location = (0, 0, 0)
    constraint = key.constraints.new(type="TRACK_TO")
    constraint.target = target
    constraint.track_axis = "TRACK_NEGATIVE_Z"
    constraint.up_axis = "UP_Y"


def create_scene():
    reset_scene()
    ensure_dir(OUTPUT)

    bpy.context.scene.render.engine = "BLENDER_EEVEE"
    bpy.context.scene.render.resolution_x = 1440
    bpy.context.scene.render.resolution_y = 900
    bpy.context.scene.render.resolution_percentage = 100
    bpy.context.scene.world.color = (0.008, 0.016, 0.042)

    scene_root = bpy.data.objects.new("CITY_SCENE_ROOT__DO_NOT_MOVE", None)
    bpy.context.scene.collection.objects.link(scene_root)
    scene_root.location = web_to_blender((0.0, -0.5, 0.0))
    scene_root["melnyklabs_note"] = "React applies this world offset. Keep it unchanged."

    ground = collection("00_GROUND__LOCKED")
    streetscape = collection("00_STREETSCAPE__LOCKED")
    anchors = collection("01_BUILDINGS__MOVE_THESE")
    editable_streetscape = collection("02_STREETSCAPE__MOVE_THESE")
    assets = collection("03_ASSETS__DO_NOT_EDIT_MESHES")
    reference = collection("04_REFERENCE_CAMERA_AND_LIGHT")
    notes = collection("05_NOTES")

    materials = {name: make_material(f"Layout__{name}", color) for name, color in PALETTE.items()}
    add_platform_outline("Platform__Lower", 1.0, -0.56, materials["platform_lower"], ground)
    add_platform_outline("Platform__Middle", 0.992, -0.28, materials["platform_mid"], ground)
    add_platform_outline("Platform__Top", 0.975, 0.0, materials["platform_top"], ground)
    add_ring("Road__Ring", 3.35, 5.25, 0.035, materials["road"], ground)
    add_cylinder("Plaza__Paving", 3.05, 0.08, (0, 0, 0.075), materials["plaza"], ground, vertices=12)
    add_ring("Plaza__Curb", 3.12, 3.34, 0.12, materials["curb"], ground, segments=12)
    add_ring("Road__OuterCurb", 5.25, 5.47, 0.105, materials["curb"], ground, segments=48)

    for building in BUILDINGS:
        add_foundation(scene_root, ground, building)
        anchor = create_anchor(scene_root, anchors, building)
        import_asset(anchor, assets, building["asset"])

    add_streetscape(scene_root, streetscape, editable_streetscape, materials)

    plaza_anchor = bpy.data.objects.new("PLAZA__LANDMARK", None)
    assets.objects.link(plaza_anchor)
    plaza_anchor.parent = scene_root
    import_asset(plaza_anchor, assets, "plaza-landmark.glb")
    add_car(scene_root, assets)
    add_guide(scene_root, assets)
    add_reference_camera(reference)
    add_light(reference)

    text = bpy.data.curves.new("README__MOVE_BUILDING_ANCHORS", "FONT")
    text.body = (
        "MelnykLabs Mini City — editable layout\n"
        "Move / rotate only orange MOVE__* anchors in 01_BUILDINGS__MOVE_THESE.\n"
        "Keep CITY_SCENE_ROOT and 00_GROUND__LOCKED unchanged.\n"
        "Save the .blend and send it back to Codex for coordinate import."
    )
    text.align_x = "CENTER"
    text.size = 0.48
    text.extrude = 0.005
    note = bpy.data.objects.new("README__MOVE_ONLY_ORANGE_ANCHORS", text)
    notes.objects.link(note)
    note.parent = scene_root
    note.location = (0, 10.5, 0.2)
    note.rotation_euler = (0, 0, math.pi)
    note.data.materials.append(materials["line"])
    note.hide_render = True

    scene_root["melnyklabs_reference"] = str(REFERENCE_IMAGE)
    scene_root["melnyklabs_export_instruction"] = "Send this .blend back; Codex reads MOVE__ anchors."
    lock_static_collection(ground)
    lock_static_collection(streetscape)
    # Assets stay selectable for inspection, but the layout anchors are visually
    # distinct and listed first in the intended collection.
    bpy.context.view_layer.objects.active = next(iter(anchors.objects))
    next(iter(anchors.objects)).select_set(True)

    bpy.ops.wm.save_as_mainfile(filepath=str(OUTPUT))
    print(f"Created editable Blender layout: {OUTPUT}")


if __name__ == "__main__":
    create_scene()
