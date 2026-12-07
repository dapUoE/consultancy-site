# Builds the club-door scene and renders pixel-art layers for The Door.
# Usage: blender -b -P scene.py -- <model.glb> <outdir> [test]
import bpy, sys, json, math, os
from mathutils import Vector, Quaternion, Euler
from bpy_extras.object_utils import world_to_camera_view

args = sys.argv[sys.argv.index('--') + 1:]
MODEL, OUT = args[0], args[1]
TEST = len(args) > 2
os.makedirs(OUT, exist_ok=True)
W, H = 480, 270
PPU = 44.0  # pixels per world unit

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = 'BLENDER_EEVEE'
scene.render.resolution_x, scene.render.resolution_y = W, H
scene.render.resolution_percentage = 100
scene.render.filter_size = 0.01
scene.eevee.taa_render_samples = 24
scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_mode = 'RGBA'
scene.view_settings.view_transform = 'Standard'
world = bpy.data.worlds.new('w'); scene.world = world
world.use_nodes = True
world.node_tree.nodes['Background'].inputs[0].default_value = (0.02, 0.025, 0.09, 1)
world.node_tree.nodes['Background'].inputs[1].default_value = 1.0

def mat(name, col, emit=0.0, rough=0.9):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1)
    b.inputs['Roughness'].default_value = rough
    if emit:
        b.inputs['Emission Color'].default_value = (*col, 1)
        b.inputs['Emission Strength'].default_value = emit
    return m

def box(name, size, loc, m, col=None):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    o = bpy.context.object; o.name = name; o.scale = size
    o.data.materials.append(m)
    if col: col.objects.link(o); scene.collection.objects.unlink(o)
    return o

def coll(name):
    c = bpy.data.collections.new(name); scene.collection.children.link(c); return c

SET, DOOR, MAN = coll('set'), coll('door'), coll('man')

# --- brick wall material -----------------------------------------------------
brick = bpy.data.materials.new('brick'); brick.use_nodes = True
nt = brick.node_tree; bsdf = nt.nodes['Principled BSDF']; bsdf.inputs['Roughness'].default_value = 1
bt = nt.nodes.new('ShaderNodeTexBrick')
bt.inputs['Color1'].default_value = (0.20, 0.07, 0.10, 1)
bt.inputs['Color2'].default_value = (0.26, 0.10, 0.12, 1)
bt.inputs['Mortar'].default_value = (0.07, 0.04, 0.09, 1)
bt.inputs['Scale'].default_value = 1.7
bt.inputs['Mortar Size'].default_value = 0.035
bt.inputs['Brick Width'].default_value = 0.62
bt.inputs['Row Height'].default_value = 0.27
tc = nt.nodes.new('ShaderNodeNewGeometry'); mp = nt.nodes.new('ShaderNodeMapping')
mp.inputs['Rotation'].default_value = (math.radians(90), 0, 0)
nt.links.new(tc.outputs['Position'], mp.inputs['Vector']); nt.links.new(mp.outputs['Vector'], bt.inputs['Vector'])
nt.links.new(bt.outputs['Color'], bsdf.inputs['Base Color'])

stone = mat('stone', (0.16, 0.16, 0.24))
kerb = mat('kerb', (0.26, 0.26, 0.36))
trim = mat('trim', (0.75, 0.74, 0.8))
dark = mat('dark', (0.01, 0.01, 0.02))
blue = mat('blue', (0.04, 0.09, 0.9), rough=0.5)
bluedk = mat('bluedk', (0.02, 0.04, 0.5), rough=0.5)
gold = mat('gold', (1.0, 0.72, 0.1), emit=0.6, rough=0.3)
glow = mat("glow", (1.0, 0.55, 0.08), emit=1.0)
neon = mat('neon', (1.0, 0.62, 0.05), emit=3.2)
neonpink = mat('neonpink', (1.0, 0.15, 0.5), emit=7)
rope = mat('rope', (0.75, 0.04, 0.1), rough=0.6)
awn = mat('awn', (0.03, 0.03, 0.06), rough=0.7)
window = mat('window', (0.5, 0.25, 0.9), emit=2.5)

DX = 0.4            # door centre x
DW, DH = 1.15, 2.25 # door size
# wall with a doorway hole: left, right, top
box('wallL', (12, 0.4, 7), (DX - DW / 2 - 6, 0.2, 3.5), brick, SET)
box('wallR', (12, 0.4, 7), (DX + DW / 2 + 6, 0.2, 3.5), brick, SET)
box('wallT', (DW, 0.4, 7 - DH), (DX, 0.2, DH + (7 - DH) / 2), brick, SET)
box('plinth', (24, 0.5, 0.28), (0, 0.2, 0.14), stone, SET)
# frame
box('frameL', (0.12, 0.5, DH + 0.12), (DX - DW / 2 - 0.06, 0.02, (DH + 0.12) / 2), trim, SET)
box('frameR', (0.12, 0.5, DH + 0.12), (DX + DW / 2 + 0.06, 0.02, (DH + 0.12) / 2), trim, SET)
box('frameT', (DW + 0.24, 0.5, 0.12), (DX, 0.02, DH + 0.06), trim, SET)
box('step', (DW + 0.7, 0.5, 0.1), (DX, -0.25, 0.05), kerb, SET)
# interior
box('inside', (DW, 0.05, DH), (DX, 0.9, DH / 2), glow, DOOR)
box('insideFloor', (DW, 1.0, 0.02), (DX, 0.45, 0.01), glow, DOOR)
# awning + sign
box('awning', (DW + 1.3, 1.0, 0.14), (DX, -0.45, DH + 0.45), awn, SET)
box('awnFront', (DW + 1.3, 0.06, 0.34), (DX, -0.95, DH + 0.36), awn, SET)
box('awnTrim', (DW + 1.3, 0.07, 0.05), (DX, -0.96, DH + 0.2), neonpink, SET)
bpy.ops.object.text_add(location=(DX, -0.05, DH + 0.95), rotation=(math.radians(90), 0, 0))
t = bpy.context.object; t.data.body = 'THE DOOR'; t.data.align_x = 'CENTER'; t.data.size = 0.62; t.data.extrude = 0.03
t.data.materials.append(neon); SET.objects.link(t); scene.collection.objects.unlink(t)
# windows glowing purple
for wx in (-4.3, 4.6):
    box('win', (1.3, 0.1, 1.5), (wx, -0.02, 2.6), window, SET)
    box('winbarV', (0.07, 0.14, 1.5), (wx, -0.04, 2.6), dark, SET)
    box('winbarH', (1.3, 0.14, 0.07), (wx, -0.04, 2.6), dark, SET)
    box('sill', (1.5, 0.3, 0.1), (wx, -0.08, 1.8), stone, SET)
# pavement, kerb, road
box('pave', (24, 3.2, 0.2), (0, -1.6, -0.1), stone, SET)
box('kerb', (24, 0.18, 0.24), (0, -3.25, -0.1), kerb, SET)
box('road', (24, 6, 0.2), (0, -6.3, -0.22), mat('road', (0.05, 0.05, 0.09)), SET)
for i in range(-12, 13, 2):
    box('joint', (0.03, 3.2, 0.005), (i + 0.5, -1.6, 0.003), mat('j%d' % i, (0.1, 0.1, 0.16)), SET)
# rope barrier: two posts and a sagging rope
def post(x, y):
    bpy.ops.mesh.primitive_cylinder_add(radius=0.05, depth=0.95, location=(x, y, 0.475), vertices=8)
    p = bpy.context.object; p.data.materials.append(gold); SET.objects.link(p); scene.collection.objects.unlink(p)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.09, location=(x, y, 0.98), segments=8, ring_count=6)
    s = bpy.context.object; s.data.materials.append(gold); SET.objects.link(s); scene.collection.objects.unlink(s)
    bpy.ops.mesh.primitive_cylinder_add(radius=0.17, depth=0.05, location=(x, y, 0.025), vertices=10)
    b = bpy.context.object; b.data.materials.append(gold); SET.objects.link(b); scene.collection.objects.unlink(b)
PX1, PX2, PY = -2.9, -1.25, -0.75
post(PX1, PY); post(PX2, PY)
cu = bpy.data.curves.new('rope', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = 0.035; cu.bevel_resolution = 1
sp = cu.splines.new('NURBS'); pts = [(PX1, PY, 0.9), ((PX1 + PX2) / 2, PY, 0.52), (PX2, PY, 0.9)]
sp.points.add(2)
for p, c in zip(sp.points, pts): p.co = (*c, 1)
sp.use_endpoint_u = True; sp.order_u = 3
ro = bpy.data.objects.new('rope', cu); ro.data.materials.append(rope); SET.objects.link(ro)
# door leaf, hinged on the right edge (bouncer side), swings inward
hinge = bpy.data.objects.new('hinge', None); hinge.location = (DX + DW / 2, 0.0, 0); DOOR.objects.link(hinge)
leaf = box('leaf', (DW, 0.08, DH), (-DW / 2, 0, DH / 2), blue, DOOR); leaf.parent = hinge
for pz in (0.62, 1.55):
    p = box('panel', (DW * 0.62, 0.03, 0.62), (-DW / 2, -0.05, pz), bluedk, DOOR); p.parent = hinge
k = box('knob', (0.1, 0.1, 0.1), (-DW + 0.16, -0.08, 1.05), gold, DOOR); k.parent = hinge

# --- lights --------------------------------------------------------------------
def light(kind, loc, energy, col, size=1.0, rot=None, spot=None):
    d = bpy.data.lights.new(kind, kind); d.energy = energy; d.color = col
    if kind in ('AREA',): d.size = size
    if kind == 'SPOT': d.spot_size = math.radians(spot or 70); d.spot_blend = 0.6; d.shadow_soft_size = 0.2
    if kind == 'POINT': d.shadow_soft_size = size
    o = bpy.data.objects.new(kind, d); o.location = loc
    if rot: o.rotation_euler = [math.radians(a) for a in rot]
    scene.collection.objects.link(o); return o
light('SPOT', (DX + 0.2, -1.4, 3.5), 900, (1.0, 0.82, 0.55), rot=(12, 0, 0), spot=95)       # lamp under the awning
light('POINT', (DX, -0.6, 3.4), 60, (1.0, 0.75, 0.3), size=0.4)                             # sign glow on the wall
light('AREA', (-6, -5, 4), 500, (0.25, 0.35, 1.0), size=6, rot=(55, 0, -50))               # cool street fill
light('AREA', (7, -4, 3.5), 380, (0.8, 0.25, 1.0), size=5, rot=(60, 0, 55))                # purple rim
light('POINT', (-4.3, -0.7, 2.6), 90, (0.6, 0.3, 1.0), size=0.6)
light('POINT', (4.6, -0.7, 2.6), 90, (0.6, 0.3, 1.0), size=0.6)
doorlight = light('AREA', (DX, -0.4, 1.2), 0, (1.0, 0.8, 0.3), size=1.2, rot=(95, 0, 0))    # spill when the door opens

# --- the bouncer ---------------------------------------------------------------
bpy.ops.import_scene.gltf(filepath=MODEL)
arm = next(o for o in bpy.data.objects if o.type == 'ARMATURE')
body = next(o for o in bpy.data.objects if o.type == 'MESH' and o.name == 'BaseHuman')
junk = bpy.data.objects.get('Icosphere')
if junk: bpy.data.objects.remove(junk)
root = arm
while root.parent: root = root.parent
def setcol(name, col, rough=0.6):
    m = bpy.data.materials.get(name)
    b = m.node_tree.nodes['Principled BSDF']
    for l in list(b.inputs['Base Color'].links): m.node_tree.links.remove(l)
    b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough
setcol('Shirt', (0.012, 0.012, 0.016)); setcol('Pants', (0.012, 0.012, 0.016))
setcol('Details', (0.03, 0.03, 0.04)); setcol('TieTexture', (0.05, 0.05, 0.07))
setcol('Hair', (0.02, 0.02, 0.02)); setcol('Eyes', (0.0, 0.0, 0.0), 0.2)
setcol('Skin', (0.55, 0.33, 0.2), 0.7)
bpy.context.view_layer.update()
# scale to 2.0 units tall, feet on the ground
zs = [(body.matrix_world @ Vector(c)).z for c in body.bound_box]
s = 2.35 / (max(zs) - min(zs)); root.scale = [v * s for v in root.scale]
bpy.context.view_layer.update()
zs = [(body.matrix_world @ Vector(c)).z for c in body.bound_box]
root.location.z -= min(zs)
BX, BY = DX + 1.25, -0.8
root.location.x, root.location.y = BX, BY
root.rotation_mode = 'XYZ'; root.rotation_euler.z += math.radians(float(os.environ.get('FACE', '-40')))
bpy.context.view_layer.update()
# sunglasses over the eyes, following the head bone
eye_idx = [i for i, m in enumerate(body.data.materials) if m.name == 'Eyes'][0]
ev = [body.matrix_world @ body.data.vertices[v].co for p in body.data.polygons if p.material_index == eye_idx for v in p.vertices]
zmax = max(v.z for v in ev); ev = [v for v in ev if v.z > zmax * 0.8]
if ev:
    c = sum(ev, Vector()) / len(ev)
    ext = Vector((max(v.x for v in ev) - min(v.x for v in ev), max(v.y for v in ev) - min(v.y for v in ev), max(v.z for v in ev) - min(v.z for v in ev)))
    shades = mat('shades', (0.0, 0.0, 0.0), rough=0.15)
    g = box('shades', (max(ext.x, ext.y) * 1.25 + 0.05, max(ext.x, ext.y) * 1.25 + 0.05, ext.z * 1.9 + 0.03), c, shades)
    g.rotation_euler.z = root.rotation_euler.z
    bpy.context.view_layer.update()
    mw = g.matrix_world.copy()
    g.parent = arm; g.parent_type = 'BONE'; g.parent_bone = 'Head'; g.matrix_world = mw
    print('SHADES at', c, ext)

# --- camera --------------------------------------------------------------------
cd = bpy.data.cameras.new('cam'); cd.type = 'ORTHO'; cd.ortho_scale = W / PPU
cam = bpy.data.objects.new('cam', cd); scene.collection.objects.link(cam); scene.camera = cam
tilt = math.radians(76)
cam.rotation_euler = (tilt, 0, 0)
target = Vector((DX, 0, 1.55))
cam.location = target + Vector((0, -math.sin(tilt), math.cos(tilt))) * 30
cd.clip_end = 100
bpy.context.view_layer.update()

def px(v):
    c = world_to_camera_view(scene, cam, Vector(v)); return [round(c.x * W, 1), round((1 - c.y) * H, 1)]
anchors = {'w': W, 'h': H, 'doorBase': px((DX, -0.1, 0)), 'doorTop': px((DX, 0, DH)), 'bouncerFeet': px((BX, BY, 0)),
           'stand': px((DX - 1.05, -0.95, 0)), 'enterDoor': px((DX, -0.2, 0)), 'ground': px((0, -0.95, 0))[1], 'unit': PPU}

ad = arm.animation_data
def use(name):
    act = bpy.data.actions.get('HumanArmature|' + name); ad.action = act
    if hasattr(ad, 'action_slot') and getattr(act, 'slots', None): ad.action_slot = act.slots[0]
    return act
def render(path, transparent=False, border=None):
    scene.render.film_transparent = transparent
    scene.render.use_border = bool(border); scene.render.use_crop_to_border = bool(border)
    if border:
        x0, y0, x1, y1 = border
        scene.render.border_min_x, scene.render.border_max_x = x0 / W, x1 / W
        scene.render.border_min_y, scene.render.border_max_y = 1 - y1 / H, 1 - y0 / H
    scene.render.filepath = os.path.join(OUT, path); bpy.ops.render.render(write_still=True)
def show(set_=True, door=True, man=True):
    for c, v in ((SET, set_), (DOOR, door), (MAN, man)):
        for o in c.objects: o.hide_render = not v
    for o in [body, arm] + [o for o in bpy.data.objects if o.name == 'shades']: o.hide_render = not man

use('Man_Idle'); scene.frame_set(0)
fx, fy = anchors['bouncerFeet']
CROP = (int(fx - 62), int(fy - 120), int(fx + 34), int(fy + 8))
anchors['bouncerCrop'] = CROP
json.dump(anchors, open(os.path.join(OUT, 'anchors.json'), 'w'), indent=1)
if TEST:
    render('test_closed.png')
    hinge.rotation_euler.z = math.radians(-78); doorlight.data.energy = 500
    use('Man_Punch'); scene.frame_set(9)
    render('test_open.png')
    sys.exit(0)

# backgrounds: door closed to open, no bouncer
show(man=False)
for i, (ang, en) in enumerate(((0, 0), (-26, 120), (-54, 320), (-80, 520))):
    hinge.rotation_euler.z = math.radians(ang); doorlight.data.energy = en
    render('bg_%d.png' % i)
hinge.rotation_euler.z = 0; doorlight.data.energy = 0

# bouncer frames, transparent, cropped
show(set_=False, door=False)
def frames(name, action, picks):
    for i, f in enumerate(picks):
        use(action); scene.frame_set(int(f)); render('man_%s_%d.png' % (name, i), True, CROP)
frames('idle', 'Man_Idle', [0, 12, 25, 37, 50, 62, 75, 87])
frames('punch', 'Man_Punch', [0, 5, 8, 11, 15, 20])
frames('clap', 'Man_Clapping', [0, 7, 13, 20, 27, 33])
head = arm.pose.bones['Head']
def headpose(name, eulers):
    for i, e in enumerate(eulers):
        use('Man_Idle'); scene.frame_set(0); base = head.rotation_quaternion.copy() if head.rotation_mode == 'QUATERNION' else None
        ad.action = None
        head.rotation_mode = 'QUATERNION'
        head.rotation_quaternion = (base or Quaternion()) @ Euler([math.radians(a) for a in e]).to_quaternion()
        bpy.context.view_layer.update()
        render('man_%s_%d.png' % (name, i), True, CROP)
headpose('nod', [(0, 0, 0), (16, 0, 0), (28, 0, 0), (12, 0, 0)])
headpose('think', [(14, 0, 14), (14, 0, -8)])
