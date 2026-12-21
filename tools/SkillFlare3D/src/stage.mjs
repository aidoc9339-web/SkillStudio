import { vapor } from "./vapor.mjs";
import * as T from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
// Multi-scale periodic mineral grain shared by the preview floor and surface normals.
function mineral() {
  const n = 512,
    buf = new Uint8Array(n * n * 4);
  let seed = 7351;
  const r = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const table = Float32Array.from({ length: 256 * 256 }, r);
  const hash = (i, j, w) => table[(i % w) + 256 * (j % w)];
  const mix = (a, b, t) => a + (b - a) * t;
  function noise(x, y, w) {
    const a = Math.floor(x),
      b = Math.floor(y);
    x -= a;
    y -= b;
    x *= x * (3 - 2 * x);
    y *= y * (3 - 2 * y);
    return mix(
      mix(hash(a, b, w), hash(a + 1, b, w), x),
      mix(hash(a, b + 1, w), hash(a + 1, b + 1, w), x),
      y,
    );
  }
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      let v = 0;
      for (let k = 4; k <= 256; k *= 2)
        v +=
          (noise((i * k) / n, (j * k) / n, k) - 0.5) *
          (0.95 / Math.pow(k, 0.25));
      const grain = r(),
        fine = noise(i / 2, j / 2, 256);
      const seam = Math.abs(v + 0.06 * (grain - 0.5));
      const p = (i + n * j) * 4;
      buf[p] = Math.max(
        0,
        Math.min(
          255,
          128 + v * 92 + grain * 46 + fine * 54 - (seam < 0.028 ? 47 : 0),
        ),
      );
      buf[p + 1] = Math.min(255, 95 + fine * 97 + grain * 60);
      buf[p + 2] = grain * 255;
      buf[p + 3] = 255;
    }
  const texture = new T.DataTexture(buf, n, n);
  texture.wrapS = texture.wrapT = T.RepeatWrapping;
  texture.minFilter = T.LinearMipmapLinearFilter;
  texture.magFilter = T.LinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}
export function studio(scene, renderer) {
  const grain = mineral(),
    haze = vapor(grain);
  scene.add(haze.mesh);
  const room = new RoomEnvironment(),
    gen = new T.PMREMGenerator(renderer);
  const env = gen.fromScene(room, 0.025).texture;
  gen.dispose();
  room.dispose();
  const key = new T.DirectionalLight(0xffe3bd, 2.45);
  key.position.set(6, 9, 4);
  key.castShadow = true;
  key.shadow.mapSize.set(1536, 1536);
  key.shadow.normalBias = 0.012;
  key.shadow.bias = -0.00018;
  Object.assign(key.shadow.camera, {
    left: -9,
    right: 9,
    top: 9,
    bottom: -9,
    near: 0.1,
    far: 40,
  });
  key.shadow.camera.updateProjectionMatrix();
  const rim = new T.DirectionalLight(0xbfdeff, 2.45);
  rim.position.set(-3, 5, -7);
  const bounce = new T.HemisphereLight(0xc7d9ed, 0x806e5a, 0.31);
  const gray = grain.image.data.slice();
  for (let i = 0; i < gray.length; i += 4) gray[i + 1] = gray[i + 2] = gray[i];
  const floorTexture = new T.DataTexture(gray, 512, 512);
  floorTexture.minFilter = T.LinearMipmapLinearFilter;
  floorTexture.magFilter = T.LinearFilter;
  floorTexture.wrapS = floorTexture.wrapT = T.RepeatWrapping;
  floorTexture.generateMipmaps = true;
  floorTexture.repeat.set(32, 32);
  floorTexture.needsUpdate = true;
  const floor = new T.Mesh(
    new T.PlaneGeometry(180, 180),
    new T.MeshStandardMaterial({
      map: floorTexture,
      roughnessMap: floorTexture,
      bumpMap: floorTexture,
      bumpScale: 0.144,
      roughness: 1,
      metalness: 0.12,
      color: 0x292828,
    }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.072;
  floor.receiveShadow = true;
  const occlusion = document.createElement("canvas");
  occlusion.width = occlusion.height = 256;
  const occ = occlusion.getContext("2d"),
    shade = new T.CanvasTexture(occlusion);
  shade.generateMipmaps = false;
  shade.minFilter = T.LinearFilter;
  floor.material.onBeforeCompile = (s) => {
    s.uniforms.shade = { value: shade };
    s.vertexShader =
      "varying vec2 vWorld;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nvWorld=vec2(position.x,position.y);",
      );
    s.fragmentShader =
      "varying vec2 vWorld;uniform sampler2D shade;\n" +
      s.fragmentShader.replace(
        "#include <opaque_fragment>",
        `float contact=texture2D(shade,vWorld/24.+.5).r;
outgoingLight*=mix(.07,1.,contact)*(.21+.79*exp(-dot(vWorld,vWorld)*.025)); 
#include <opaque_fragment>`,
      );
  };
  const local = new T.PointLight(0xff7330, 0, 7, 2);
  function update(model, u) {
    if (!rig.visible) return;
    haze.animate(u);
    occ.fillStyle = "#fff";
    occ.fillRect(0, 0, 256, 256);
    let heat = 0,
      ice = 0;
    const center = new T.Vector3();
    for (const { mesh: m } of model.nodes) {
      const { x, y, z } = m.position,
        r =
          Math.max(m.scale.x, m.scale.z) *
          (m.name.includes("sword") ? 0.25 : 1),
        kind = m.material.userData.finish;
      if (r < 0.02) continue;
      if (kind === "coal") {
        heat += r;
        center.addScaledVector(m.position, r);
      }
      if (kind === "ice") ice += r;
      if (!m.castShadow || y > 2.4 || r < 0.054) continue;
      const size =
        (Math.max(0.08, Math.min(0.82, r) * 1.82 + 0.11 * y) * 256) / 24;
      const a = 128 + (x * 256) / 24,
        b = 128 + (z * 256) / 24;
      const gradient = occ.createRadialGradient(a, b, 0, a, b, size);
      gradient.addColorStop(
        0,
        "rgba(0,0,0," + 0.96 / (1 + Math.max(0, y - m.scale.y) * 5) + ")",
      );
      gradient.addColorStop(1, "rgba(0,0,0,0)");
      occ.fillStyle = gradient;
      occ.fillRect(a - size, b - size, size * 2, size * 2);
    }
    shade.needsUpdate = true;
    if (heat > 0.01) {
      local.color.setHex(0xff6626);
      local.position.copy(center.multiplyScalar(1 / heat));
      local.position.y += 0.74;
      local.intensity =
        Math.min(24, heat * 5) *
        (1 + 0.09 * Math.sin(87 * u) + 0.08 * Math.sin(43 * u));
    } else {
      local.color.setHex(0x72d9ff);
      local.position.set(-0.2, 0.53, 0.15);
      local.intensity = Math.min(3.8, ice * 0.59);
    }
  }
  const rig = new T.Group();
  rig.add(key, rim, bounce, floor, local);
  scene.add(rig);
  renderer.shadowMap.type = T.PCFShadowMap;
  function detail(mat) {
    const kind = mat.userData.finish;
    if (!kind || kind === "light" || kind === "mist") return;
    mat.customProgramCacheKey = () => kind;
    mat.onBeforeCompile = (s) => {
      s.uniforms.stone = { value: grain };
      s.fragmentShader = s.fragmentShader.replace(
        "#include <normal_fragment_maps>",
        `#include <normal_fragment_maps>
vec3 micro=texture2D(stone,q*vec2(1.12,.85)).rgb-.65;
normal=normalize(normal+micro*${kind === "slate" ? ".68" : kind === "coal" ? ".47" : ".026"});
`,
      );
      if (kind === "ice")
        s.fragmentShader = s.fragmentShader.replace(
          "#include <opaque_fragment>",
          `
float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.5);
vec3 streak=texture2D(stone,q*vec2(.57,.059)).rgb;
float fissure=1.-smoothstep(.002,.018,abs(texture2D(stone,q*.105+.004*streak.rr).r-.59));
vec3 bounce=vec3(.21,.52,.69)*(.7+streak.r)*(.12+edge);
outgoingLight=outgoingLight*(.39+.58*streak.r)+bounce+vec3(.15,.24,.34)*fissure;
#include <opaque_fragment>
`,
        );
      s.vertexShader =
        "varying vec3 vStone;\n" +
        s.vertexShader.replace(
          "#include <begin_vertex>",
          "#include <begin_vertex>\nvStone=position;",
        );
      s.fragmentShader =
        "varying vec3 vStone;uniform sampler2D stone;\n" +
        s.fragmentShader
          .replace(
            "#include <color_fragment>",
            `#include <color_fragment>
vec2 q=vStone.xy+vStone.z*vec2(.48,.77);
vec3 grit=texture2D(stone,q*.84).rgb;
float crack=abs(texture2D(stone,q*.115+.014*grit.gg).r-.64);
float frost=1.-smoothstep(.003,.024,crack);
${kind === "ice" ? "diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.73,.86,.91),frost*.08+grit.b*.045);" : kind === "coal" ? "diffuseColor.rgb*=.52+.65*grit.r;totalEmissiveRadiance*=.025+7.*pow(frost,2.);" : "diffuseColor.rgb*=.5+.68*grit.r;"}
`,
          )
          .replace(
            "#include <roughnessmap_fragment>",
            "#include <roughnessmap_fragment>\n roughnessFactor=clamp(roughnessFactor+(grit.g-.72)*.36,.045,1.);",
          );
    };
  }
  function setup(d, model) {
    const on = d.look !== "classic";
    haze.setup(d);
    rig.visible = on;
    floor.visible = on;
    scene.environment = on ? env : null;
    scene.environmentIntensity = 0.47;
    scene.background = new T.Color(on ? 0x171e25 : 0x060b16);
    scene.fog = on ? new T.FogExp2(0x171e25, 0.019) : null;
    renderer.toneMapping = on ? T.ACESFilmicToneMapping : T.NoToneMapping;
    renderer.toneMappingExposure = d.exposure ?? 1;
    renderer.shadowMap.enabled = on;
    key.position.set(
      8 * Math.sin(((d.sun ?? 55) * Math.PI) / 180),
      8,
      8 * Math.cos(((d.sun ?? 55) * Math.PI) / 180),
    );
    if (on)
      for (const m of new Set(model.nodes.map((n) => n.mesh.material)))
        detail(m);
  }
  return { setup, floor, update };
}
