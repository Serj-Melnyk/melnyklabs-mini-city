# MelnykLabs Mini City — editable Blender layout

Open `melnyklabs-mini-city-layout.blend` in Blender 3.6 or newer.

Use `01_BUILDINGS__MOVE_THESE`. Each orange `MOVE__*` Empty is one physical
building in the website:

1. Developer Studio
2. Project District 1
3. Project District 3
4. Innovation Lab
5. Service Garage
6. Contact Station

Use `02_STREETSCAPE__MOVE_THESE` to move the six blue `MOVE__CROSSWALK_*`
anchors, the six blue `MOVE__BENCH_*` anchors, and the blue `MOVE__TREE_*`
anchors. Their visible stripes, parts, trunks and crowns follow their anchor
as a group.

Do not move `CITY_SCENE_ROOT` or either locked collection; those preserve the
website's coordinate conversion and vehicle-safe road geometry.

The locked scene also includes the current road markings, six crossings,
trees, benches, lamps, shrubs, plaza, car, and guide. They are reference
context for composition, not extra objects that need manual adjustment.

When the layout is ready, save the `.blend` file and send it back. Codex can
read building, crossing and bench anchors and transfer them into the React
scene configuration.

For Codex: `tools/blender/read_layout_transforms.py` reads the returned scene
without changing it and prints the converted Three.js transforms for review.
