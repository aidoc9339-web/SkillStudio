import { build } from "./model.mjs";
// Mesh-local positions and sampled transforms. Right handed +Y up. Rotations xyzw.
export function bake(d) {
  const model = build(d);
  try {
    const frames = model.stats.frames;
    const nodes = model.nodes.map(({ mesh, animate }) => {
      const positions = mesh.geometry.getAttribute("position").array;
      const keys = [];
      for (let i = 0; i <= frames; i++) {
        animate(i / frames);
        keys.push(
          ...mesh.position.toArray(),
          ...mesh.quaternion.toArray(),
          ...mesh.scale.toArray(),
        );
      }
      return {
        name: mesh.name,
        finish: mesh.material.userData.finish || "light",
        ...(mesh.material.isMeshStandardMaterial
          ? {
              lit: !mesh.material.transparent,
              metallic: mesh.material.metalness,
              smoothness: 1 - mesh.material.roughness,
              emission: mesh.material.emissive
                .clone()
                .multiplyScalar(mesh.material.emissiveIntensity)
                .toArray(),
            }
          : {}),
        color: "#" + mesh.material.color.getHexString(),
        vertices: Array.from(positions),
        intensity: Array.from(mesh.geometry.getAttribute("color").array),
        keys,
      };
    });
    return { version: 1, name: d.name, duration: d.duration, frames, nodes };
  } finally {
    model.dispose();
  }
}
