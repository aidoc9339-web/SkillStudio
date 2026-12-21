import * as T from "three";
export const finishes = [
  ["auto", "자동", "Auto"],
  ["ice", "빙정", "Glacial"],
  ["slate", "현무암", "Basalt"],
  ["steel", "단조 금속", "Forged steel"],
  ["brass", "황동", "Brass"],
  ["coal", "용암석", "Cinder"],
  ["silk", "비단", "Silk"],
  ["mist", "안개", "Mist"],
  ["light", "발광", "Light"],
];
export function finish(l, d) {
  if (l.finish && l.finish !== "auto") return l.finish;
  const k = l.type,
    theme = d.cast?.theme;
  if (["lightning", "beam", "embers"].includes(k)) return "light";
  if (["nova", "seal", "helix", "slash"].includes(k)) return "mist";
  if (["sword", "hook", "chime", "cross"].includes(k))
    return theme === "sun" ? "brass" : "steel";
  if (["moth", "petal", "card"].includes(k)) return "silk";
  if (["glacier", "shards"].includes(k) || theme === "frost") return "ice";
  if (k === "basalt") return "slate";
  if (theme === "ember" || theme === "blood") return "coal";
  return theme === "sun" ? "brass" : "ice";
}
export function material(l, d, kind) {
  if (d.look === "classic")
    return new T.MeshBasicMaterial({
      color: l.color,
      vertexColors: true,
      side: T.DoubleSide,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      toneMapped: false,
    });
  const [tint, weight, metalness, roughness, opacity, heat] = {
    ice: [0xaccddf, 0.41, 0.23, 0.113, 0.94, 0.012],
    steel: [0x909695, 0.85, 0.91, 0.265, 1, 0],
    brass: [0xba803f, 0.87, 0.88, 0.32, 1, 0],
    slate: [0x4d4b49, 0.97, 0.09, 0.82, 1, 0],
    coal: [0x160c0b, 0.985, 0.19, 0.75, 1, 0.24],
    silk: [0xc19774, 0.33, 0.17, 0.48, 0.97, 0],
    mist: [0x73797e, 0.45, 0.22, 0.45, 0.31, 0.11],
    light: [0xffe6ca, 0.14, 0.11, 0.32, 0.86, 0.72],
  }[kind];
  const color = new T.Color(l.color).lerp(new T.Color(tint), weight);
  const m = new T.MeshStandardMaterial({
    vertexColors: true,
    color,
    metalness,
    roughness: l.roughness ?? roughness,
    side: T.DoubleSide,
    opacity,
    transparent: opacity < 0.9,
    depthWrite: opacity >= 0.9,
    emissive: new T.Color(l.color),
    emissiveIntensity:
      heat * (l.glow ?? 1) + Math.max(0, (l.glow ?? 1) - 1) * 0.09,
  });
  if (!m.transparent) m.opacity = 1;
  m.userData.finish = kind;
  return m;
}
// Hard-edged section rings, chipped corners and inset veins. Unindexed for the Unity baker.
export function sculpt(type, seed, kind) {
  let state = seed >>> 0;
  const rand = () =>
    (state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296;
  const vertices = [],
    colors = [];
  function tri(a, b, c, ca, cb = ca, cc = ca) {
    vertices.push(...a, ...b, ...c);
    for (const k of [ca, cb, cc]) {
      const v = Math.max(0.04, Math.min(1, k));
      colors.push(
        ...(kind === "ice"
          ? [v ** 1.75, v ** 1.12, v ** 0.68]
          : [v, v * 0.98, v * 0.94]),
      );
    }
  }
  function quad(a, b, c, d, f, g = f) {
    tri(a, b, d, f, f, g);
    tri(b, c, d, f, g, g);
  }
  const sword = type === "sword";
  if (type === "basalt") {
    const g = new T.IcosahedronGeometry(1, 3);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        y = p.getY(i),
        z = p.getZ(i);
      const h =
        0.5 +
        0.25 * Math.sin(4 * x + 7 * y + seed) * Math.cos(z * 13) +
        0.17 * Math.cos(7 * x + 11 * z + seed) +
        0.08 * Math.sin(17 * y - 19 * z);
      const v = 0.8 + 0.27 * h;
      vertices.push(x * v, y * v, z * v);
      const k = 0.28 + 0.52 * h + 0.15 * y;
      colors.push(k, k * 0.97, k * 0.9);
    }
    g.dispose();
  } else if (sword) {
    const levels = [
      [-0.47, 0.055, 0.046],
      [-0.38, 0.142, 0.076],
      [-0.26, 0.106, 0.048],
      [0.58, 0.066, 0.034],
      [0.87, 0.001, 0.001],
    ];
    const bands = levels.map(([y, w, z]) => [
      [-w, y, 0],
      [-0.57 * w, y, z * 0.81],
      [0, y, z],
      [0.57 * w, y, z * 0.81],
      [w, y, 0],
      [0.57 * w, y, -z * 0.81],
      [0, y, -z],
      [-0.57 * w, y, -z * 0.81],
    ]);
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 8; j++) {
        const n = (j + 1) % 8;
        quad(
          bands[i][j],
          bands[i + 1][j],
          bands[i + 1][n],
          bands[i][n],
          [0.98, 0.42, 0.6, 0.94][j % 4],
        );
      }
    for (const [x, y, w, h] of [
      [0, -0.58, 0.035, 0.19],
      [0, -0.415, 0.28, 0.026],
      [0, -0.755, 0.062, 0.039],
      [-0.26, -0.4, 0.022, 0.05],
      [0.26, -0.4, 0.022, 0.05],
    ]) {
      const g = new T.BoxGeometry(w * 2, h * 2, 0.075)
        .toNonIndexed()
        .translate(x, y, 0);
      const a = g.attributes.position.array;
      for (let k = 0; k < a.length; k += 9)
        tri(
          a.slice(k, k + 3),
          a.slice(k + 3, k + 6),
          a.slice(k + 6, k + 9),
          y === -0.58 ? 0.16 : 0.69,
        );
      g.dispose();
    }
  } else {
    const rock = type === "basalt" || kind === "slate" || kind === "coal";
    const n = rock ? 13 : 6,
      phi = rand() * 6.28;
    const sides = Array.from({ length: n }, (_, i) => [
      phi + (6.283185 * i) / n + rand() * 0.16,
      0.76 + 0.24 * rand(),
      rand() - 0.5,
    ]);
    const profile = rock
      ? [
          [-0.95, 0.42],
          [-0.55, 0.95],
          [0.12, 1],
          [0.74, 0.82],
          [1, 0.37],
        ]
      : [
          [-1, 0.19],
          [-0.78, 0.68],
          [-0.26, 0.96],
          [0.43, 0.91],
          [0.63, 0.77],
          [0.95, 0.15],
          [1, 0.014],
        ];
    const rings = profile.map(([h, w], j) =>
      sides.map(([a, r, b]) => {
        const width =
          r * w * (rock ? 0.76 + 0.35 * rand() : 0.92 + 0.08 * rand());
        const y =
          h + (j > 0 && j < profile.length - 1 ? b * (rock ? 0.58 : 0.27) : 0);
        return [
          Math.cos(a) * width + 0.23 * h,
          y,
          Math.sin(a) * width + 0.09 * h,
        ];
      }),
    );
    for (let j = 0; j < rings.length - 1; j++)
      for (let i = 0; i < n; i++) {
        const k = (i + 1) % n,
          A = rings[j][i],
          B = rings[j][k],
          C = rings[j + 1][k],
          D = rings[j + 1][i];
        const f = rock
          ? 0.35 + rand() * 0.6
          : 0.13 + (0.45 * j) / profile.length + 0.25 * rand();
        quad(A, D, C, B, f, Math.min(1, f + 0.22 * rand()));
        if (!rock && j >= 1 && j <= 4) {
          const at = (u, v) =>
            A.map(
              (x, k) =>
                ((1 - v) * ((1 - u) * x + u * B[k]) +
                  v * ((1 - u) * D[k] + u * C[k])) *
                (k === 1 ? 1 : 1.008),
            );
          for (let k = 0; k < 4; k++) {
            const x = rand() * 0.88,
              y = rand() * 0.7;
            tri(
              at(x, y),
              at(x + 0.023, y),
              at(x + 0.11, y + 0.18 + rand() * 0.1),
              0.91,
            );
          }
        }
      }
    for (let i = 0; i < n; i++)
      for (const j of [0, rings.length - 1])
        tri(
          rings[j][i],
          rings[j][(i + 1) % n],
          [j ? 0.23 : -0.23, j ? 1 : -1, j ? 0.09 : -0.09],
          0.82,
        );
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  return g;
}
