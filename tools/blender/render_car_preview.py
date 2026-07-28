from pathlib import Path

import bpy
from mathutils import Vector


ROOT = Path.cwd()
MODEL_PATH = ROOT / "public/assets/models/melnyklabs-sports-car.glb"
OUTPUT_PATH = ROOT / "docs/design/melnyklabs-sports-car-preview.png"


def look_at(obj, target):
    direction = Vector(target) - obj.location
    obj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()


def add_area_light(name, location, energy, size, color):
    light_data = bpy.data.lights.new(name=name, type="AREA")
    light_data.energy = energy
    light_data.size = size
    light_data.color = color
    light = bpy.data.objects.new(name, light_data)
    bpy.context.collection.objects.link(light)
    light.location = location
    look_at(light, (0, 0, 0.25))


bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(MODEL_PATH))

for obj in bpy.context.scene.objects:
    if obj.type == "MESH":
        obj.select_set(True)

bpy.ops.mesh.primitive_plane_add(size=20, location=(0, 0, -0.015))
ground = bpy.context.object
ground.name = "PreviewGround"
ground_material = bpy.data.materials.new("PreviewGroundMaterial")
ground_material.diffuse_color = (0.16, 0.31, 0.46, 1)
ground.data.materials.append(ground_material)

camera_data = bpy.data.cameras.new("PreviewCamera")
camera = bpy.data.objects.new("PreviewCamera", camera_data)
bpy.context.collection.objects.link(camera)
camera.location = (3.3, -4.1, 2.65)
camera.data.type = "ORTHO"
camera.data.ortho_scale = 3.15
camera.data.lens = 52
look_at(camera, (0, 0, 0.34))
bpy.context.scene.camera = camera

add_area_light("KeyLight", (3.8, -3.3, 5.4), 780, 4.0, (1.0, 0.76, 0.61))
add_area_light("FillLight", (-3.2, -1.4, 3.1), 430, 3.5, (0.52, 0.72, 1.0))
add_area_light("RimLight", (-1.4, 3.6, 4.0), 520, 2.8, (0.4, 0.67, 1.0))

scene = bpy.context.scene
scene.render.engine = "BLENDER_EEVEE"
scene.eevee.use_gtao = True
scene.eevee.gtao_distance = 3
scene.eevee.gtao_factor = 1.2
scene.render.resolution_x = 900
scene.render.resolution_y = 600
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "PNG"
scene.render.film_transparent = False
scene.render.filepath = str(OUTPUT_PATH)
scene.world = bpy.data.worlds.new("PreviewWorld")
scene.world.color = (0.025, 0.065, 0.14)
scene.view_settings.view_transform = "Standard"
scene.view_settings.look = "Medium High Contrast"
scene.view_settings.exposure = 0
scene.view_settings.gamma = 1

bpy.ops.render.render(write_still=True)
print(f"Rendered current sports-car preview to {OUTPUT_PATH}")
