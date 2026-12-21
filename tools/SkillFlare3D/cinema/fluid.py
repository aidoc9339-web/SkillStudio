"""Deterministic buoyant smoke/fire, cell-centred semi-Lagrangian solver."""
import numpy as np
import math


class Plume:
    def __init__(self, size, seed, fire=True):
        self.n = n = size
        self.fire = fire
        self.frame = 0
        self.grid = np.indices((n,n,n), dtype=np.float32)
        self.data = np.zeros((n,n,n,5), np.float32)  # xyz velocity, fuel, soot
        # Periodic pressure solve with a damping band before the boundary.
        k = np.fft.fftfreq(n).astype('f')
        k[n//2] = 0
        self.freq = [k[:,None,None], k[None,:,None], k[None,None,:n//2+1]]
        self.inv = 1/np.maximum(sum(x*x for x in self.freq), 1.e-10)
        x,y,z = self.grid/n
        self.sponge = np.minimum.reduce([np.clip(np.minimum(q,1-q)*14,0,1) for q in (x,y,z)])
        self.sources=[]
        rng=np.random.default_rng(seed)
        for i in range(11):
            a=i*2.39996
            r=.17*rng.uniform(.38,1.18)
            dist=(x-.5-r*math.cos(a))**2+(y-.5-r*math.sin(a))**2
            shape=np.exp(-dist/rng.uniform(.0007,.0022)-((z-.105)/.039)**2)
            self.sources.append((shape, a))
        self.noise=rng.uniform(-1,1,(n,n,n,3)).astype('f')
        self.wind = .3*np.sin(16*x+6*z)+.23*np.cos(14*y+7*z)

    def advect(self):
        n=self.n
        q=np.clip(self.grid-self.data[...,:3].transpose(3,0,1,2),0,n-1.001)
        a=q.astype(np.int32)
        w=(q-a).astype('f')
        base=(a[0]*n+a[1])*n+a[2]
        v=self.data.reshape(-1,5)
        result=np.zeros_like(self.data)
        for i in (0,1):
            for j in (0,1):
                for k in (0,1):
                    factor=(w[0] if i else 1-w[0])*(w[1] if j else 1-w[1])*(w[2] if k else 1-w[2])
                    result+=factor[...,None]*v[base+i*n*n+j*n+k]
        self.data=result

    def project(self):
        # Remove the component parallel to the wave vector (Poisson projection).
        freq=self.freq
        vel=[np.fft.rfftn(self.data[...,i]) for i in range(3)]
        pressure=sum(f*u for f,u in zip(freq,vel))*self.inv
        for i in range(3):
            self.data[...,i]=np.fft.irfftn(vel[i]-freq[i]*pressure)

    def step(self, strength=1.0):
        self.advect()
        v=self.data
        n=self.n
        v*=self.sponge[...,None]
        v[...,:3]*=.969
        heat,smoke=v[...,3],v[...,4]
        smoke*=.984
        smoke+=heat*.037
        heat*=.853
        for shape,a in self.sources:
            rate=.62+.35*math.sin(.43*self.frame+3*a)+.14*math.sin(a*11-.76*self.frame)
            jet=shape*rate*strength*.8
            heat+=jet*.95
            smoke+=jet*.17
            v[...,2]+=jet*(.024*n if self.fire else .005*n)
            v[...,0]+=jet*math.cos(a+.9)*.012*n
            v[...,1]+=jet*math.sin(a+.9)*.012*n
        np.clip(heat,0,1.5,out=heat)
        np.clip(smoke,0,2,out=smoke)
        v[...,2]+=(heat*.0043+smoke*.001)*n*(1 if self.fire else .21)
        v[...,0]+=self.wind*smoke*.003*n
        v[...,:3]+=np.roll(self.noise,self.frame,axis=2)*(heat+smoke)[...,None]*.013*n
        self.project()
        self.frame+=1

    def save(self, path, width=5.8):
        import openvdb as vdb
        step=width/self.n
        transform=vdb.createLinearTransform(voxelSize=step)
        
        grids=[]
        for name,index in [('density',4),('flame',3)]:
            if name=='flame' and not self.fire:
                continue
            field=self.data[...,index].copy()
            if not np.isfinite(field).all():
                raise ValueError('Nonfinite field')
            field[field<.002]=0
            g=vdb.FloatGrid()
            g.name=name
            g.gridClass=vdb.GridClass.FOG_VOLUME
            g.transform=transform
            g.copyFromArray(field)
            grids.append(g)
        vdb.write(str(path),grids=grids)
        print('VDB',path,self.frame,[g.activeVoxelCount() for g in grids],flush=True)

