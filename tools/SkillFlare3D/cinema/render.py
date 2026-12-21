"""Run in a new background Blender process, never in an open project."""
from pathlib import Path
import argparse, sys, math, json, random
import bpy, bmesh
from mathutils import Vector, Quaternion
sys.path.insert(0,str(Path(__file__).resolve().parent))
import materials
from fluid import Plume
from maps import generate

def args():
    p=argparse.ArgumentParser()
    p.add_argument('folder',type=Path)
    p.add_argument('--width',type=int,default=1920)
    p.add_argument('--samples',type=int,default=64)
    p.add_argument('--frame',type=int)
    p.add_argument('--end',type=int)
    p.add_argument('--grid',type=int,choices=[48,64,80,96,128],default=80)
    p.add_argument('--fluid',choices=['auto','fire','mist','off'],default='auto')
    p.add_argument('--ior',type=float,default=1.31)
    p.add_argument('--maps',type=Path)
    p.add_argument('--device',choices=['auto','cpu'],default='auto')
    p.add_argument('--blend',action='store_true')
    p.add_argument('--transparent',action='store_true')
    return p.parse_args(sys.argv[sys.argv.index('--')+1:])


def point(obj,target):
    obj.rotation_euler=(Vector(target)-obj.location).to_track_quat('-Z','Y').to_euler()


def light(name,pos,color,power,width,target):
    data=bpy.data.lights.new(name,'AREA')
    data.energy=power
    data.color=color
    data.shape='DISK'
    data.size=width
    ob=bpy.data.objects.new(name,data)
    bpy.context.collection.objects.link(ob)
    ob.location=pos
    point(ob,target)
    return ob


def mesh(item, kind):
    raw=item['vertices']
    verts=[(x,-z,y) for x,y,z in zip(raw[::3],raw[1::3],raw[2::3])]
    data=bpy.data.meshes.new(item['name'])
    data.from_pydata(verts,[],[(i,i+1,i+2) for i in range(0,len(verts),3)])
    bm=bmesh.new()
    bm.from_mesh(data)
    bmesh.ops.remove_doubles(bm,verts=list(bm.verts),dist=.000001)
    if kind=='ice' and any(k in item['name'] for k in ('glacier','shards','core','comet','orbit')):
        # Exclude decorative detached scratch triangles from solid dielectric volumes.
        detached=[f for f in bm.faces if all(e.is_boundary for e in f.edges)]
        if detached and len(detached)<len(bm.faces):
            bmesh.ops.delete(bm,geom=detached,context='FACES')
    bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces))
    bm.to_mesh(data)
    bm.free()
    data.update()
    return data


def transform(ob,k):
    x,y,z,a,b,c,w,sx,sy,sz=k
    ob.location=(x,-z,y)
    ob.rotation_mode='QUATERNION'
    ob.rotation_quaternion=Quaternion((w,a,-c,b))
    ob.scale=(sx,sz,sy)
    ob.hide_render=max(sx,sy,sz)<.0001


def configure(s,opt):
    s.render.engine='CYCLES'
    s.cycles.samples=opt.samples
    s.render.use_persistent_data=True
    s.cycles.use_denoising=True
    s.cycles.max_bounces=16
    s.cycles.transmission_bounces=12
    s.cycles.transparent_max_bounces=12
    s.cycles.volume_bounces=1
    s.cycles.sample_clamp_indirect=8
    s.cycles.volume_step_rate=.19 if opt.width>=1920 else .48
    s.render.resolution_x=opt.width
    s.render.resolution_y=round(opt.width*9/32)*2
    s.render.resolution_percentage=100
    s.render.film_transparent=opt.transparent
    s.render.image_settings.file_format='PNG'
    s.render.image_settings.color_depth='16'
    s.render.image_settings.color_mode='RGBA'
    s.view_settings.view_transform='AgX'
    if opt.device=='auto':
        pref=bpy.context.preferences.addons['cycles'].preferences
        for backend in ('OPTIX','CUDA','HIP','METAL'):
            try:
                pref.compute_device_type=backend
                pref.refresh_devices()
                if not any(dev.type==backend for dev in pref.devices):
                    continue
                for dev in pref.devices:
                    dev.use=dev.type==backend
                s.cycles.device='GPU'
                print('DEVICE',backend,flush=True)
                break
            except (TypeError,RuntimeError):
                continue


def main():
    opt=args()
    root=opt.folder.resolve()
    job=json.loads((root/'scene.json').read_text(encoding='utf8'))
    d,clip=job['recipe'],job['clip']
    first=opt.frame if opt.frame is not None else round(clip['frames']*job.get('time',.48))
    last=opt.end if opt.end is not None else first
    if not 0<=first<=last<=clip['frames'] or not 256<=opt.width<=8192 or not 1<=opt.samples<=4096 or not 1<=opt.ior<=2:
        raise ValueError('Invalid render range, size, samples or IOR')
    maps=opt.maps.resolve() if opt.maps else root/'maps'
    if opt.maps is None and not (maps/'normal.png').exists():
        generate(maps)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene
    configure(s,opt)
    s.world=bpy.data.worlds.new('Winter sky')
    if not s.world.node_tree: s.world.use_nodes=True
    bg=s.world.node_tree.nodes.get('Background')
    bg.inputs[0].default_value=(.09,.14,.21,1)
    bg.inputs[1].default_value=.34
    s.view_settings.exposure=math.log2(d.get('exposure',1))
    s.render.fps=d['fps']
    objects=[]
    cache={}
    for item in clip['nodes']:
        kind=item.get('finish','steel')
        ident=item['name'].split('_')[0]
        if ident not in cache:
            rgb=tuple((v/255)**2.2 for v in bytes.fromhex(item['color'][1:]))
            cache[ident]=materials.surface(kind,rgb,1-item.get('smoothness',.65),item.get('metallic',0),maps,opt.ior,d['layers'][int(ident[1:])].get('glow',1),ident=='L0' or '_glacier_' not in item['name'] and '_embers_' not in item['name'] and int(ident[1:])<3)
        ob=bpy.data.objects.new(item['name'],mesh(item,kind))
        s.collection.objects.link(ob)
        ob.data.materials.append(cache[ident])
        if kind=='slate':
            sub=ob.modifiers.new('Stone relief','SUBSURF')
            sub.levels=sub.render_levels=2
            dis=ob.modifiers.new('Broken surface','DISPLACE')
            dis.texture=bpy.data.textures.get('Mineral pits') or bpy.data.textures.new('Mineral pits',type='CLOUDS')
            dis.texture.noise_scale=.18
            dis.texture.noise_depth=2
            dis.strength=.16
        if kind in ('ice','steel','brass','slate','coal') and len(ob.data.polygons)>20:
            bevel=ob.modifiers.new('Edge glints','BEVEL')
            bevel.width=.013 if kind=='ice' else .022
            bevel.segments=3
            bevel.limit_method='ANGLE'
            bevel.angle_limit=.34
            bevel.use_clamp_overlap=True
        objects.append((ob,item))
    fire=any(it.get('finish')=='coal' for _,it in objects) or d.get('cast',{}).get('theme')=='ember'
    mode=opt.fluid if opt.fluid!='auto' else 'fire' if fire else 'mist' if any(it.get('finish')=='ice' for _,it in objects) else 'off'
    fire=mode=='fire'
    target=(0,0,1.14)
    bpy.ops.object.camera_add(location=(4.45,-6.3,3.56))
    cam=s.camera=bpy.context.object
    cam.data.lens=36
    cam.data.clip_end=1500
    if d.get('cast'):
        path=job.get('paths',[])
        pts=[Vector((x,-z,y)) for entry in path for x,y,z in entry['samples']]+[Vector((0,0,0))]
        low=Vector(min(v[i] for v in pts) for i in range(3))
        high=Vector(max(v[i] for v in pts) for i in range(3))
        target=(high+low)/2
        cam.location=target+Vector((1,-1.32,1.05)).normalized()*max(8,(high-low).length*2.25)
    if job.get('camera'):
        c=job['camera']
        def conv(v):return (v[0],-v[2],v[1])
        cam.location=conv(c['eye'])
        target=conv(c['target'])
        cam.data.lens=cam.data.sensor_width/(2*math.tan(math.radians(c['fov'])/2)*16/9)
    point(cam,target)
    cam.data.dof.use_dof=True
    cam.data.dof.focus_distance=(cam.location-Vector(target)).length
    cam.data.dof.aperture_fstop=4.2
    if not opt.transparent:
        bpy.ops.mesh.primitive_plane_add(size=1600,location=(0,0,-.065))
        floor=bpy.context.object
        floor.data.materials.append(materials.surface('ground',(.032,.042,.055),.55,.23,maps,1,0))
        rng=random.Random(219)
        gravel=materials.surface('slate',(.088,.092,.10),.68,.05,maps,1,0)
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2,radius=1)
        source=bpy.context.object
        source.data.materials.append(gravel)
        for i in range(380):
            stone=source if not i else source.copy()
            if i:s.collection.objects.link(stone)
            a=rng.random()*6.28
            r=.3+5*rng.random()**1.45
            size=.009+.09*rng.random()**4
            stone.location=(r*math.cos(a),r*math.sin(a),-.066)
            stone.scale=(size,size*.71,size*.5)
            stone.rotation_euler=(rng.random(),rng.random(),a)
    theta=math.radians(d.get('sun',55))
    light('Softbox',(6*math.sin(theta),-6*math.cos(theta),6.4),(1,.81,.63),580,4.5,target)
    light('Horizon',(-3.4,4,3.5),(.43,.68,1),870,3,target)
    light('Edge',(2.2,3.8,2.7),(1,.52,.24) if fire else (.75,.91,1),630,1.4,target)
    if not fire:light('Fill',(-.6,-1.2,2.6),(.57,.85,1),138,1.4,(0,0,.6))
    if fire:core_light=light('Core',(0,0,1.38),(1,.138,.018),330,1.65,(0,0,0))
    sim=Plume(opt.grid,d['seed'],fire) if mode!='off' else None
    volume=None
    plume_ob=None
    for frame in range(first,last+1):
        s.frame_set(frame)
        print("FRAME",frame,flush=True)
        t=frame/clip['frames']
        for ob,it in objects:
            transform(ob,it['keys'][frame*10:frame*10+10])
            if '_embers_' in it['name']:
                ob.scale*=.29
        if sim is not None:
            steps=round(t*d['duration']*30)
            while sim.frame<steps:
                phase=sim.frame/(30*d['duration'])
                sim.step(min(1,max(0,(.83-phase)*6)))
            if steps:
                vdb=root/f'field-{frame:04}.vdb'
                sim.save(vdb)
                if volume is None:
                    volume=bpy.data.volumes.new('Plume')
                    ob=bpy.data.objects.new('Plume',volume)
                    s.collection.objects.link(ob)
                    ob.location=(-2.9,-2.9,-.106*5.8) if fire else (-2.9,-2.9,-.106*1.55)
                    if not fire:ob.scale.z=.267
                    volume.materials.append(materials.plume(fire,d.get('vapor',.52)*1.9))
                    plume_ob=ob
                anchor=Vector((0,0,0))
                if job.get("paths"):
                    path=job['paths'][0]
                    fraction=(t*d['duration']-path['launchSeconds'])/(path['endSeconds']-path['launchSeconds'])
                    f=max(0,min(1,fraction))*32
                    j=min(31,int(f))
                    x,y,z=Vector(path['samples'][j]).lerp(Vector(path['samples'][j+1]),f-j)
                    anchor=Vector((x,-z,y))
                    size=.38
                    plume_ob.scale=(size,size,size if fire else size*.4)
                    plume_ob.location=anchor+Vector((-2.9*size,-2.9*size,-.615*plume_ob.scale.z))
                    if fire:
                        core_light.location=anchor+Vector((0,0,.6))
                        core_light.data.energy=65
                volume.filepath=str(vdb)
                volume.update_tag()
        s.render.filepath=str(root/f'frame-{frame:04}.png')
        if opt.blend and frame==last:

            bpy.ops.wm.save_as_mainfile(filepath=str(root/'shot.blend'),relative_remap=True)
        bpy.ops.render.render(write_still=True)
    print('FILM_OK',first,last,flush=True)


if __name__=='__main__':
    main()
