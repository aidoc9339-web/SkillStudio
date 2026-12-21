import * as T from "three";
import { position, timing, clamp } from "./paths.mjs";
// Camera-facing turbulence layers for the live and transparent raster renders.
export function vapor(grain) {
  const uniforms = {
    grain: { value: grain },
    time: { value: 0 },
    amount: { value: 0 },
    fire: { value: 0 },
    tint: { value: new T.Color() },
  };
  const mat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms,
    vertexShader: `
varying vec2 st;
varying float phase;
void main(){
st=uv;
phase=instanceMatrix[3].w;
vec4 center=modelViewMatrix*vec4(instanceMatrix[3].xyz,1.);
center.xy+=position.xy*vec2(instanceMatrix[0][0],instanceMatrix[1][1]);
gl_Position=projectionMatrix*center;
}`,
    fragmentShader: `
varying vec2 st;
varying float phase;
uniform sampler2D grain;
uniform float time,amount,fire;
uniform vec3 tint;
void main(){
vec2 p=st-.5;
float f=fract(time*1.5+phase);
vec2 q=p*vec2(.42,.31)+vec2(phase,phase-time*.21);
float n=texture2D(grain,q).r;
n=.63*n+.37*texture2D(grain,q*2.65+vec2(n*.1,-time*.23)).r;
float base=max(0.,1.-dot(p,p)*4.);
float mask=pow(base,1.75)*smoothstep(.42,.85,n);
float life=sin(f*3.14159);
vec3 col=mix(tint*.38,tint,n);
if(fire>.5){
float hot=smoothstep(.58,.8,n-.27*p.y)*life;
col=mix(vec3(.045,.032,.028),vec3(1.92,.32,.032),hot*hot);
mask*=1.35;
}
gl_FragColor=vec4(col,clamp(mask*amount*life,0.,.86));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,
  });
  const mesh = new T.InstancedMesh(new T.PlaneGeometry(1, 1), mat, 32);
  mesh.frustumCulled = false;
  mesh.renderOrder = 5;
  let d;
  function setup(data) {
    d = data;
    const theme = d.cast?.theme,
      fire =
        theme === "ember" ||
        d.layers.some((l) => l.enabled && l.finish === "coal");
    uniforms.fire.value = +fire;
    uniforms.tint.value.setHex(
      theme === "frost" || d.layers.some((l) => l.type === "glacier")
        ? 0x98bccb
        : 0x877869,
    );
    uniforms.amount.value = d.vapor ?? (d.cast ? 0.32 : 0.39);
    mesh.visible = d.look !== "classic" && uniforms.amount.value > 0;
  }
  function animate(t) {
    if (!mesh.visible) return;
    uniforms.time.value = t;
    const fire = uniforms.fire.value;
    const a = d.cast,
      scale = a ? 0.46 : 1;
    const at = (v) => {
      if (!a) return [0, 0, 0];
      const [start, end] = timing(a, 0);
      return position(a, 0, clamp((v - start) / (end - start)));
    };
    const v = new T.Matrix4();
    for (let i = 0; i < 32; i++) {
      const p = (i * 0.61803399) % 1,
        f = (t * 1.5 + p) % 1,
        k = i * 2.4 + 0.3 * t;
      const r = (0.21 + f * 1.81) * (fire ? 0.61 : 1) * scale;
      const [x, y, z] = at(t - i * 0.0038);
      const w = scale * (1.28 + f * 1.9);
      v.makeScale(w, w * (fire ? 1.07 : 0.68), 1);
      v.setPosition(
        x + Math.cos(k) * r,
        y + scale * (0.08 + f * f * (fire ? 2.6 : 0.78)),
        z + Math.sin(k) * r,
      );
      v.elements[15] = p;
      mesh.setMatrixAt(i, v);
    }
    uniforms.amount.value =
      (d.vapor ?? (a ? 0.32 : 0.39)) * Math.min(1, t * 6, (1 - t) * 5);
    mesh.instanceMatrix.needsUpdate = true;
  }
  return { mesh, setup, animate };
}
