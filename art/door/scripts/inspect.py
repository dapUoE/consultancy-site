import bpy, sys
path = sys.argv[sys.argv.index('--') + 1]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=path)
for o in bpy.data.objects:
    print('OBJ', o.type, o.name, [round(v, 2) for v in o.dimensions], [m.name for m in getattr(o.data, 'materials', [])] if o.type == 'MESH' else '')
for a in bpy.data.actions:
    print('ACT', a.name, a.frame_range[:])
for m in bpy.data.materials:
    bsdf = m.node_tree.nodes.get('Principled BSDF') if m.node_tree else None
    print('MAT', m.name, [round(c, 2) for c in bsdf.inputs['Base Color'].default_value] if bsdf else '')
arm = next(o for o in bpy.data.objects if o.type == 'ARMATURE')
print('BONES', [b.name for b in arm.data.bones])
