"""Generate tileable, linear data maps at native resolution. No downloaded assets."""
from pathlib import Path
import struct
import zlib
import numpy as np


def png(path, data):
    def chunk(kind, buf):
        return struct.pack('>I',len(buf))+kind+buf+struct.pack('>I',zlib.crc32(kind+buf))
    n=data.shape[0]
    mode=2 if data.ndim==3 else 0
    head=struct.pack('>IIBBBBB',n,n,8,mode,0,0,0)
    scan=b''.join(b'\x00'+row.tobytes() for row in data)
    path.write_bytes(b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',head)+chunk(b'IDAT',zlib.compress(scan,3))+chunk(b'IEND',b''))


def generate(directory, n=4096):
    directory=Path(directory)
    directory.mkdir(exist_ok=True)
    rng=np.random.default_rng(8157)
    def noise(k):
        base=rng.random((k,k),dtype='f')-.5
        t=np.arange(n,dtype='f')*(k/n)
        i=t.astype('i')
        j=(i+1)%k
        w=t-i.astype('f')
        w=w*w*(3-2*w)
        tmp=base[:,i]*(1-w)+base[:,j]*w
        result=np.empty((n,n),'f')
        for a in range(0,n,128):
            s=slice(a,a+128)
            result[s]=tmp[i[s]]*(1-w[s,None])+tmp[j[s]]*w[s,None]
        return result
    def store(name,data):
        png(directory/(name+'.png'),(np.clip(data,0,1)*255+.5).astype('uint8'))
    h=np.zeros((n,n),'f')
    for k in (4,8,16,32,64,128,256,512,1024,2048):
        if k<=n:
            h+=noise(k)*(k/32)**(-.38)*.23
    grains=noise(n)
    veins=np.exp(-np.abs(h+.19*noise(32))*84)
    veins=np.maximum(veins,np.exp(-np.abs(h-.025)*350))
    grit=noise(n//2)
    height=.5+.53*h+.055*grit+.038*grains-.19*veins
    store('relief',height)
    store('fissure',veins)
    store('roughness',.49+h*.35+.22*grit+.29*grains+veins*.29)
    store('mineral',np.stack([.47+h*.33+grains*.135,.49+h*.38+grains*.158,.5+h*.45+grains*.17],axis=-1)*(1-veins[...,None]*.58))
    dx=np.roll(height,1,1)-np.roll(height,-1,1)
    dy=np.roll(height,-1,0)-np.roll(height,1,0)
    v=np.stack((dx,dy,np.full_like(dx,.18)),axis=-1)
    v/=np.sqrt((v*v).sum(axis=-1))[...,None]
    store('normal',.5+.5*v)
    print('TEXTURES',n,directory,flush=True)


if __name__=='__main__':
    generate(Path(__file__).parent/'maps')
