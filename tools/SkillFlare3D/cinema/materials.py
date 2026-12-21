"""Cycles materials. All maps are linear data, box projected in object space."""
import bpy
from pathlib import Path


def node(tree, name):
    return tree.nodes.new('ShaderNode'+name)


def link(tree, source, target):
    tree.links.new(source, target)


def scale(tree, src, gain, offset=0.0):
    n=node(tree,'Math')
    n.operation='MULTIPLY_ADD'
    link(tree,src,n.inputs[0])
    n.inputs[1].default_value=gain
    n.inputs[2].default_value=offset
    return n.outputs[0]


def new(name):
    m=bpy.data.materials.new(name)
    if not m.node_tree: m.use_nodes=True
    t=m.node_tree
    t.nodes.clear()
    return m,t,node(t,'OutputMaterial')


def surface(kind, rgb, roughness, metal, maps, ior, emission, interior=False):
    m,t,out=new(kind)
    bs=node(t,'BsdfPrincipled')
    link(t,bs.outputs[0],out.inputs['Surface'])
    inputs=bs.inputs
    coords=node(t,'TexCoord')
    mapping=node(t,'VectorMath')
    mapping.operation='SCALE'
    mapping.inputs['Scale'].default_value=.19 if kind=='ground' else .52
    link(t,coords.outputs['Object'],mapping.inputs[0])
    def image(key):
        tex=node(t,'TexImage')
        tex.image=bpy.data.images.load(str(maps/(key+'.png')),check_existing=True)
        tex.image.colorspace_settings.name='Non-Color'
        tex.projection='BOX'
        tex.projection_blend=.24
        link(t,mapping.outputs[0],tex.inputs[0])
        return tex.outputs[0]
    def tint(src, col):
        mix=node(t,'MixRGB')
        mix.blend_type='MULTIPLY'
        mix.inputs[0].default_value=1
        link(t,src,mix.inputs[1])
        mix.inputs[2].default_value=(*col,1.)
        return mix.outputs[0]
    ice=kind=='ice'
    stone=kind in ('ground','slate','coal')
    inputs['Metallic'].default_value=metal
    inputs['Base Color'].default_value=(*rgb,1)
    inputs['Roughness'].default_value=roughness
    if kind in ('mist','light'):
        inputs['Emission Color'].default_value=(*rgb,1)
        inputs['Emission Strength'].default_value=3.5 if kind=='light' else .22
        inputs['Alpha'].default_value=.36 if kind=='mist' else .88
        return m
    if ice:
        inputs['Metallic'].default_value=0
        inputs['IOR'].default_value=ior
        inputs['Transmission Weight'].default_value=1.
        inputs['Base Color'].default_value=tuple(.90+.10*x for x in rgb)+(1.,)
        absorb=node(t,'VolumeAbsorption')
        absorb.inputs['Color'].default_value=(.08,.69,.94,1)
        absorb.inputs['Density'].default_value=.93
        if interior:link(t,absorb.outputs[0],out.inputs['Volume'])
        link(t,scale(t,image('fissure'),-.28,.996),inputs['Transmission Weight'])
        link(t,scale(t,image('fissure'),.32,max(.012,roughness*.25)),inputs['Roughness'])
    else:
        link(t,tint(image('mineral'),[min(1.5,x*1.48) for x in rgb]),inputs['Base Color'])
        link(t,scale(t,image('roughness'),.36,max(.02,roughness-.18)),inputs['Roughness'])
        if kind=='coal':
            inputs['Emission Color'].default_value=(1,.103,.006,1)
            link(t,scale(t,image('fissure'),1.35*emission),inputs['Emission Strength'])
    bump=node(t,'Bump')
    bump.inputs['Distance'].default_value=.002 if ice else (.046 if stone else .003)
    bump.inputs['Strength'].default_value=.22 if ice else .58
    link(t,image('relief'),bump.inputs['Height'])
    n=node(t,'NormalMap')
    n.space='OBJECT'
    n.inputs['Strength'].default_value=.012 if ice else .055
    link(t,image('normal'),n.inputs['Color'])
    link(t,n.outputs[0],bump.inputs['Normal'])
    link(t,bump.outputs[0],inputs['Normal'])
    return m


def plume(fire, strength):
    m,t,out=new('Combustion' if fire else 'Cold mist')
    info=node(t,'VolumeInfo')
    vol=node(t,'VolumePrincipled')
    vol.inputs['Density Attribute'].default_value=''
    vol.inputs['Temperature Attribute'].default_value=''
    vol.inputs['Color Attribute'].default_value=''
    vol.inputs['Color'].default_value=(.18,.14,.13,1) if fire else (.7,.81,.87,1)
    tex=node(t,'TexNoise')
    tex.inputs['Scale'].default_value=9
    tex.inputs['Detail'].default_value=5
    tex.inputs['Distortion'].default_value=.75
    coord=node(t,'TexCoord')
    link(t,coord.outputs['Object'],tex.inputs['Vector'])
    def modulate(grid):
        n=node(t,'Math')
        n.operation='MULTIPLY'
        attr=node(t,"Attribute")
        attr.attribute_name=grid.lower()
        link(t,attr.outputs['Fac'],n.inputs[0])
        link(t,scale(t,tex.outputs[0],10,-4.1),n.inputs[1])
        n.use_clamp=True
        return n.outputs[0]
    link(t,scale(t,modulate('Density'),strength*(3.7 if fire else .36)),vol.inputs['Density'])
    if fire:
        hot=modulate('Flame')
        black=node(t,'Blackbody')
        link(t,scale(t,hot,970,1040),black.inputs[0])
        link(t,black.outputs[0],vol.inputs['Emission Color'])
        power=node(t,'Math')
        power.operation='POWER'
        power.inputs[1].default_value=2.45
        cut=scale(t,hot,1,-.12)
        cut.node.use_clamp=True
        link(t,cut,power.inputs[0])
        link(t,scale(t,power.outputs[0],5.4*strength),vol.inputs['Emission Strength'])
    link(t,vol.outputs[0],out.inputs['Volume'])
    return m
