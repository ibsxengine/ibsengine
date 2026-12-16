"""Escena Blender del cubo-asistente de IBS Engine.
Uso: python build_cube.py <salida.png> <res> <samples> <shadow:0|1> [<archivo.blend>]
Geometria ajustada a la silueta del PNG oficial (IoU 0.983):
elevacion 38.5 deg, semialtura 1.02 (ancho 2), junta 0.26 (blanco visible = 11.1 % del ancho), grosor 0.03, vuelo superior 0.12.
"""
import sys, math
import bpy, bmesh, addon_utils
from mathutils import Vector

out, res, samples, shadow = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4] == "1"
blend_path = sys.argv[5] if len(sys.argv) > 5 else None

# --- parametros cerrados -------------------------------------------------
ELEV, AZ = 38.5, -45.0
H, GI, T, O = 1.02, 0.26, 0.03, 0.12
RECESS = 0.045          # profundidad del nucleo blanco bajo la superficie (sombra interior de la junta)
BEVEL = 0.014

def srgb(h):
    h = h.lstrip("#"); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return [((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in c] + [1.0]

SHADOW, MID_A, MID_B, HIGH = srgb("#6f5838"), srgb("#8d6736"), srgb("#917142"), srgb("#b28f55")

addon_utils.enable("cycles", default_set=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scn = bpy.context.scene
scn.render.engine = "CYCLES"
scn.cycles.device = "CPU"
scn.cycles.samples = samples
scn.cycles.use_adaptive_sampling = True
scn.cycles.adaptive_threshold = 0.015
scn.cycles.use_denoising = True
scn.cycles.denoiser = "OPENIMAGEDENOISE"
scn.render.resolution_x = scn.render.resolution_y = res
scn.render.film_transparent = True
scn.render.image_settings.file_format = "PNG"
scn.render.image_settings.color_mode = "RGBA"
scn.render.image_settings.color_depth = "16"
scn.view_settings.view_transform = "Standard"   # fidelidad de color frente a la paleta
scn.view_settings.look = "None"

# --- geometria ----------------------------------------------------------------
def box(name, xr, yr, zr, mat, bevel=True):
    me = bpy.data.meshes.new(name)
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts:
        v.co.x = xr[0] if v.co.x < 0 else xr[1]
        v.co.y = yr[0] if v.co.y < 0 else yr[1]
        v.co.z = zr[0] if v.co.z < 0 else zr[1]
    bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new(name, me)
    scn.collection.objects.link(ob)
    ob.data.materials.append(mat)
    if bevel:
        m = ob.modifiers.new("Bisel", "BEVEL")
        m.width, m.segments, m.limit_method = BEVEL, 5, "NONE"
        m.harden_normals = True
    for p in me.polygons:
        p.use_smooth = True
    return ob

# material oro satinado cepillado con bandas diagonales
gold = bpy.data.materials.new("IBS_Oro_Satinado"); gold.use_nodes = True
nt = gold.node_tree; N = nt.nodes; L = nt.links
bsdf = N["Principled BSDF"]
bsdf.inputs["Metallic"].default_value = 1.0
bsdf.inputs["Roughness"].default_value = 0.34
bsdf.inputs["Anisotropic"].default_value = 0.0
tex = N.new("ShaderNodeTexCoord")
sep = N.new("ShaderNodeSeparateXYZ"); L.new(tex.outputs["Object"], sep.inputs[0])
# coordenada diagonal: banda de brillo que cruza cada cara en diagonal, como en el logo
w = N.new("ShaderNodeMath"); w.operation = "MULTIPLY_ADD"
L.new(sep.outputs["Z"], w.inputs[0]); w.inputs[1].default_value = 0.55
xy = N.new("ShaderNodeMath"); xy.operation = "SUBTRACT"
L.new(sep.outputs["X"], xy.inputs[0]); L.new(sep.outputs["Y"], xy.inputs[1])
xys = N.new("ShaderNodeMath"); xys.operation = "MULTIPLY"; L.new(xy.outputs[0], xys.inputs[0]); xys.inputs[1].default_value = 0.22
L.new(xys.outputs[0], w.inputs[2])
band = N.new("ShaderNodeMath"); band.operation = "MULTIPLY_ADD"
L.new(w.outputs[0], band.inputs[0]); band.inputs[1].default_value = 0.42; band.inputs[2].default_value = 0.5
ramp = N.new("ShaderNodeValToRGB"); L.new(band.outputs[0], ramp.inputs[0])
cr = ramp.color_ramp; cr.interpolation = "EASE"
cr.elements[0].position, cr.elements[0].color = 0.05, SHADOW
cr.elements[1].position, cr.elements[1].color = 0.95, MID_A
e = cr.elements.new(0.42); e.color = MID_B
e = cr.elements.new(0.63); e.color = srgb("#c9a262")  # compensa la atenuacion del entorno: el render llega a #b28f55
e = cr.elements.new(0.77); e.color = MID_B
L.new(ramp.outputs[0], bsdf.inputs["Base Color"])
# cepillado fino: ruido muy estirado -> variacion de rugosidad + micro relieve
mapn = N.new("ShaderNodeMapping"); L.new(tex.outputs["Object"], mapn.inputs[0])
mapn.inputs["Scale"].default_value = (2.0, 2.0, 260.0)
mapn.inputs["Rotation"].default_value = (0.0, math.radians(55), math.radians(45))
noise = N.new("ShaderNodeTexNoise"); noise.inputs["Scale"].default_value = 6.0; noise.inputs["Detail"].default_value = 4.0
L.new(mapn.outputs[0], noise.inputs["Vector"])
rr = N.new("ShaderNodeMapRange"); L.new(noise.outputs["Fac"], rr.inputs[0])
rr.inputs[3].default_value, rr.inputs[4].default_value = 0.28, 0.40
L.new(rr.outputs[0], bsdf.inputs["Roughness"])
bump = N.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.04; bump.inputs["Distance"].default_value = 0.002
L.new(noise.outputs["Fac"], bump.inputs["Height"]); L.new(bump.outputs[0], bsdf.inputs["Normal"])

# nucleo blanco opaco (juntas)
white = bpy.data.materials.new("IBS_Junta_Blanca"); white.use_nodes = True
wb = white.node_tree.nodes["Principled BSDF"]
wb.inputs["Base Color"].default_value = (0.92, 0.92, 0.91, 1)
wb.inputs["Roughness"].default_value = 0.55
wb.inputs["Emission Color"].default_value = (1, 1, 1, 1)
wb.inputs["Emission Strength"].default_value = 0.10

r = RECESS
box("Nucleo_Blanco", (-1 + r, 1 - r), (-1 + r, 1 - r), (-H + r, H - r), white, bevel=False)
box("Cara_Superior", (-1 - O, 1 - GI), (-1 + GI, 1 + O), (H - r, H + T), gold)
box("Cara_Derecha", (1 - r, 1 + T), (-1 + GI, 1), (-H, H - GI), gold)
box("Cara_Izquierda", (-1, 1 - GI), (-1 - T, -1 + r), (-H, H - GI), gold)

# --- camara ortografica con el angulo del logo ----------------------------------
e_, a_ = math.radians(ELEV), math.radians(AZ)
d = Vector((math.cos(e_) * math.cos(a_), math.cos(e_) * math.sin(a_), math.sin(e_)))
cam_d = bpy.data.cameras.new("Camara"); cam_d.type = "ORTHO"; cam_d.ortho_scale = 4.3
cam = bpy.data.objects.new("Camara", cam_d); scn.collection.objects.link(cam)
cam.location = d * 20
cam.rotation_euler = (-d).to_track_quat("-Z", "Y").to_euler()
cam_d.shift_y = 0.0
scn.camera = cam

# --- iluminacion de estudio: luz principal calida arriba-izquierda, contra fria, relleno suave ----
def area(name, loc, energy, size, color):
    ld = bpy.data.lights.new(name, "AREA"); ld.energy = energy; ld.size = size; ld.color = color
    ob = bpy.data.objects.new(name, ld); scn.collection.objects.link(ob)
    ob.location = loc
    ob.rotation_euler = (-Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    return ob

area("Luz_Principal", (-3.5, -6.5, 7.0), 520, 5.0, (1.0, 0.95, 0.86))
area("Contra_Fria", (5.5, 4.5, 3.0), 260, 4.0, (0.70, 0.78, 1.0))
area("Relleno", (6.0, -4.0, 1.5), 160, 6.0, (1.0, 0.97, 0.92))
area("Cenital", (0.0, 0.0, 8.0), 40, 6.0, (1.0, 1.0, 1.0))

# entorno: degradado navy abajo -> claro calido arriba (reflejos ambientales)
world = bpy.data.worlds.new("Entorno"); scn.world = world; world.use_nodes = True
wn = world.node_tree.nodes; wl = world.node_tree.links
bg = wn["Background"]; bg.inputs["Strength"].default_value = 1.0
tc = wn.new("ShaderNodeTexCoord"); sp = wn.new("ShaderNodeSeparateXYZ"); wl.new(tc.outputs["Generated"], sp.inputs[0])
wr = wn.new("ShaderNodeValToRGB"); wl.new(sp.outputs["Z"], wr.inputs[0])
# estudio neutro calido: el metal refleja luz (color fiel a la paleta) con un toque navy abajo
wr.color_ramp.elements[0].position, wr.color_ramp.elements[0].color = 0.0, srgb("#cfc8bc")
wr.color_ramp.elements[1].position, wr.color_ramp.elements[1].color = 0.62, srgb("#ddd6ca")
el = wr.color_ramp.elements.new(0.40); el.color = srgb("#f4efe6")
wl.new(wr.outputs[0], bg.inputs["Color"])

# --- suelo receptor de sombra (solo para la version de fondo claro) ----------------
if shadow:
    bpy.ops.mesh.primitive_plane_add(size=30, location=(0, 0, -H - 0.001))
    pl = bpy.context.active_object; pl.name = "Suelo_Sombra"; pl.is_shadow_catcher = True
    pl.visible_glossy = False; pl.visible_diffuse = False; pl.visible_transmission = False

scn.render.filepath = out
bpy.ops.render.render(write_still=True)
if blend_path:
    bpy.ops.wm.save_as_mainfile(filepath=blend_path)
print("OK", out)
