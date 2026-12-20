import * as T from "three";
import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js";
import { build } from "./model.mjs";
export async function glb(d) {
  const scene = build(d);
  try {
    const steps = Math.max(8, scene.stats.frames);
    const times = [],
      tracks = [];
    for (const { mesh: m, animate } of scene.nodes) {
      const xyz = [],
        q = [],
        s = [];
      let previous = null;
      for (let i = 0; i <= steps; i++) {
        if (times.length <= steps) times.push((d.duration * i) / steps);
        animate(i / steps);
        if (previous && previous.dot(m.quaternion) < 0)
          m.quaternion.set(...m.quaternion.toArray().map((v) => -v));
        previous = m.quaternion.clone();
        xyz.push(...m.position.toArray());
        q.push(...m.quaternion.toArray());
        s.push(...m.scale.toArray());
      }
      tracks.push(
        new T.VectorKeyframeTrack(m.name + ".position", times, xyz),
        new T.QuaternionKeyframeTrack(m.name + ".quaternion", times, q),
        new T.VectorKeyframeTrack(m.name + ".scale", times, s),
      );
    }
    scene.pose(0.45);
    const clip = new T.AnimationClip("Cast", d.duration, tracks);
    const buffer = await new GLTFExporter().parseAsync(scene.root, {
      binary: true,
      trs: true,
      animations: [clip],
    });
    return buffer;
  } finally {
    scene.dispose();
  }
}
