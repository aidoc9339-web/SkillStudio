import { finishes } from "./surfaces.mjs";
import { checkCast } from "./paths.mjs";
import data from "./catalog.json" with { type: "json" };
export const routes = [
  ...data.motions,
  ["return", "왕복", "Return"],
  ["swap", "순간 이동", "Blink"],
  ["swing", "곡선", "Curve"],
];
export const shapes = [
  "glacier",
  "basalt",
  "hook",
  "bud",
  "chime",
  "moth",
  "sword",
  "card",
  "star",
  "petal",
  "cross",
  "seal",
  "nova",
  "shards",
  "helix",
  "slash",
  "orbit",
  "beam",
  "lightning",
  "aegis",
  "core",
  "comet",
  "embers",
];
export const names = [
  "빙주",
  "암편",
  "갈고리",
  "씨방",
  "풍경",
  "달나방",
  "검",
  "카드",
  "별",
  "꽃잎",
  "십자가",
  "각인",
  "충격파",
  "결정 파편",
  "나선",
  "참격",
  "궤도",
  "광선",
  "번개",
  "보호막",
  "중심핵",
  "혜성",
  "불티",
];
const teal = "#35e8ff",
  gold = "#ffb534",
  purple = "#9974ff",
  mint = "#57ffb0",
  flame = "#ff582d",
  rose = "#ff5099",
  white = "#eafaff";
export function layer(type, patch = {}) {
  return {
    type,
    color: teal,
    count: {
      glacier: 13,
      basalt: 18,
      hook: 3,
      bud: 1,
      chime: 4,
      moth: 1,
      sword: 6,
      card: 5,
      star: 3,
      petal: 10,
      cross: 4,
      seal: 1,
      nova: 3,
      shards: 18,
      helix: 3,
      slash: 2,
      orbit: 12,
      beam: 3,
      lightning: 4,
      aegis: 1,
      core: 1,
      comet: 4,
      embers: 56,
    }[type],
    size: 1,
    height: 0,
    tilt: 0,
    yaw: 0,
    spin: 0.5,
    start: 0,
    end: 1,
    enabled: true,
    ...patch,
  };
}
const L = (type, color, size, patch) => layer(type, { color, size, ...patch });
export const presets = [
  [
    "Astral Bloom",
    "성운 개화",
    [
      L("seal", teal, 1, { spin: 0.18 }),
      L("helix", purple, 1.05),
      L("orbit", teal, 1, { tilt: 23 }),
      L("shards", teal, 0.95, { count: 15 }),
      L("core", white, 0.8, { height: 1.35 }),
      L("embers", purple, 1.05),
    ],
  ],
  [
    "Emberfall",
    "화염 낙하",
    [
      L("seal", flame, 1.05),
      L("comet", gold, 1, { count: 6 }),
      L("nova", flame, 1.18, { start: 0.18 }),
      L("embers", gold, 1.35),
      L("core", gold, 1.3, { start: 0.25 }),
    ],
  ],
  [
    "Moon Sever",
    "월광 참격",
    [
      L("slash", teal, 1.25, { tilt: 26 }),
      L("slash", white, 1.12, { tilt: -35, count: 1, spin: -0.7 }),
      L("embers", teal, 0.85),
      L("nova", purple, 0.95),
    ],
  ],
  [
    "Thorn Citadel",
    "가시 성채",
    [
      L("seal", mint, 0.94),
      L("shards", mint, 1.15, { count: 24 }),
      L("shards", gold, 0.58, { count: 8 }),
      L("helix", mint, 0.72),
      L("embers", white, 0.84),
    ],
  ],
  [
    "Storm Gate",
    "폭풍 관문",
    [
      L("seal", purple, 1),
      L("lightning", teal, 1.15, { count: 6 }),
      L("core", white, 0.75, { height: 0.75 }),
      L("nova", teal, 1),
      L("embers", purple, 1),
    ],
  ],
  [
    "Solar Lance",
    "태양의 창",
    [
      L("beam", gold, 1.1, { tilt: 54 }),
      L("seal", gold, 0.64, { tilt: 54, height: 1.1 }),
      L("orbit", flame, 0.72, { tilt: 54 }),
      L("embers", white, 0.7),
    ],
  ],
  [
    "Verdant Ward",
    "신록 수호",
    [
      L("aegis", mint, 1),
      L("seal", mint, 0.95),
      L("orbit", gold, 1.04, { tilt: 35 }),
      L("embers", mint, 1),
    ],
  ],
  [
    "Violet Rift",
    "보랏빛 균열",
    [
      L("seal", purple, 0.94, { tilt: 79, height: 1.75 }),
      L("helix", rose, 1, { tilt: 70 }),
      L("core", purple, 1.6, { height: 1.4 }),
      L("embers", rose, 1.2),
    ],
  ],
  [
    "Dawn Spiral",
    "여명 나선",
    [
      L("helix", gold, 1.25, { count: 4 }),
      L("helix", rose, 0.78, { spin: -1 }),
      L("core", white, 0.7, { height: 2.4 }),
      L("nova", rose, 1.1),
    ],
  ],
  [
    "Frost Crown",
    "서리 왕관",
    [
      L("seal", white, 0.85),
      L("shards", teal, 1.15, { count: 10 }),
      L("aegis", teal, 0.72),
      L("embers", white, 1.2),
    ],
  ],
  [
    "Binary Stars",
    "쌍성 궤도",
    [
      L("orbit", gold, 1.05, { tilt: 48 }),
      L("orbit", teal, 1.05, { tilt: -48, spin: -0.5 }),
      L("core", white, 1.4, { height: 1.5 }),
      L("embers", teal, 0.95),
    ],
  ],
  [
    "Wildfire",
    "들불",
    [
      L("nova", flame, 1.25, { count: 4 }),
      L("slash", gold, 0.9, { count: 3 }),
      L("shards", flame, 0.92),
      L("embers", gold, 1.35, { count: 80 }),
    ],
  ],
];
presets.push(
  [
    "Icefall",
    "빙하 균열",
    [
      L("glacier", "#5da6ba", 1.2, { count: 10, spin: 0 }),
      L("glacier", "#acd3d5", 0.72, {
        count: 16,
        spin: 0,
        start: 0.08,
        yaw: 17,
      }),
      L("basalt", "#574d43", 1.1, { count: 30, spin: 0 }),
      L("glacier", "#c7e4f0", 0.39, { count: 23, spin: 0, start: 0.14 }),
      L("embers", "#cbebf4", 1.1, { count: 78, finish: "ice", spin: 0.1 }),
    ],
  ],
  [
    "Caldera",
    "화산암 분출",
    [
      L("basalt", "#8f6750", 1, { count: 30, spin: 0 }),
      L("glacier", "#ff5613", 0.97, { count: 11, spin: 0, finish: "coal" }),
      L("basalt", "#ff5822", 0.6, { count: 24, finish: "coal", spin: 0 }),
      L("embers", "#ff7722", 1.2, { count: 110, glow: 1.7 }),
    ],
  ],
  [
    "Iron Oath",
    "강철 서약",
    [
      L("sword", "#7d96a9", 1.35, { count: 7, spin: 0.23 }),
      L("sword", "#c99659", 0.74, { count: 5, finish: "brass", spin: -0.22 }),
      L("basalt", "#594638", 0.76, { count: 23, spin: 0 }),
      L("embers", "#d9c5ab", 0.86, { count: 39, finish: "brass" }),
    ],
  ],
);
export function preset(i = 0) {
  const [name, , layers] = presets[i];
  return {
    version: 1,
    name,
    duration: 2.4,
    fps: 24,
    seed: 73 + i,
    bloom: 1.05,
    layers: structuredClone(layers),
  };
}
function ok(v, k) {
  if (!v) throw Error("Invalid " + k);
}
function keys(obj, list) {
  ok(
    obj &&
      typeof obj === "object" &&
      Object.keys(obj).every((k) => list.includes(k)),
    "fields",
  );
}
export const ranges = {
  size: [0.05, 4],
  count: [1, 128],
  height: [-6, 6],
  tilt: [-180, 180],
  yaw: [-180, 180],
  spin: [-4, 4],
  start: [0, 0.99],
  end: [0.01, 1],
};
export function validate(d) {
  keys(d, [
    "version",
    "name",
    "duration",
    "fps",
    "seed",
    "bloom",
    "cast",
    "look",
    "sun",
    "exposure",
    "vapor",
    "layers",
  ]);
  ok(d.look === undefined || ["classic", "studio"].includes(d.look), "look");
  for (const [k, min, max] of [
    ["vapor", 0, 1],
    ["sun", -180, 180],
    ["exposure", 0.2, 2.5],
  ])
    ok(
      d[k] === undefined ||
        (Number.isFinite(d[k]) && d[k] >= min && d[k] <= max),
      k,
    );
  if (d.cast !== undefined) checkCast(d.cast);
  ok(
    d.version === 1 &&
      typeof d.name === "string" &&
      d.name.trim().length > 0 &&
      d.name.length <= 80,
    "v1 name",
  );
  ok(
    Number.isFinite(d.duration) && d.duration >= 0.25 && d.duration <= 10,
    "duration 0.25–10",
  );
  ok(Number.isInteger(d.fps) && d.fps >= 6 && d.fps <= 60, "fps 6–60");
  ok(Number.isInteger(d.seed) && d.seed >= 0 && d.seed < 2147483648, "seed");
  ok(Number.isFinite(d.bloom) && d.bloom >= 0 && d.bloom <= 3, "bloom");
  ok(
    Array.isArray(d.layers) && d.layers.length >= 1 && d.layers.length <= 16,
    "layers 1–16",
  );
  let nodes = 0;
  for (const [i, l] of d.layers.entries()) {
    keys(l, [
      "type",
      "color",
      "enabled",
      ...Object.keys(ranges),
      "path",
      "travel",
      "role",
      "finish",
      "roughness",
      "glow",
    ]);
    ok(
      l.finish === undefined || finishes.some((r) => r[0] === l.finish),
      "finish",
    );
    for (const [k, max] of [
      ["roughness", 1],
      ["glow", 3],
    ])
      ok(
        l[k] === undefined ||
          (Number.isFinite(l[k]) && l[k] >= 0 && l[k] <= max),
        k,
      );
    if (l.role !== undefined)
      ok(
        d.cast &&
          [
            "source",
            "head",
            "sparks",
            "trail1",
            "trail2",
            "trail3",
            "impact",
            "mark",
            "flash",
            "link",
          ].includes(l.role),
        "cast role",
      );
    ok(l.path === undefined || routes.some((r) => r[0] === l.path), "motion");
    ok(
      l.travel === undefined ||
        (Number.isFinite(l.travel) && l.travel >= 0 && l.travel <= 4),
      "travel",
    );
    ok(
      shapes.includes(l.type) && typeof l.enabled === "boolean",
      "layer " + i + " type",
    );
    ok(
      typeof l.color === "string" && /^#[0-9a-f]{6}$/i.test(l.color),
      "layer " + i + " color",
    );
    for (const [k, [min, max]] of Object.entries(ranges))
      ok(
        Number.isFinite(l[k]) && l[k] >= min && l[k] <= max,
        "layer " + i + " " + k,
      );
    ok(
      l.start < l.end && Number.isInteger(l.count),
      "layer " + i + " time or count",
    );
    ok(
      l.count <=
        (["embers", "shards"].includes(l.type)
          ? 128
          : ["seal", "aegis", "core"].includes(l.type)
            ? 4
            : 32),
      "layer " + i + " count",
    );
    if (l.enabled) nodes += l.count;
  }
  ok(nodes >= 1 && nodes <= 400, "enabled instances 1–400");
  return {
    name: d.name,
    layers: d.layers.length,
    nodes,
    frames: Math.ceil(d.duration * d.fps),
    duration: d.duration,
  };
}
export function fromForge(catalog, id) {
  const item = catalog?.skills?.find((s) => s.id === id);
  ok(item, "skill ID");
  const map = {
    slash: 2,
    blade: 2,
    nova: 0,
    fire: 1,
    bolt: 4,
    heal: 6,
    shield: 6,
    comet: 1,
    star: 10,
    void: 7,
  };
  const d = preset(map[item.effect] ?? 0);
  d.name = item.name;
  d.layers[0].color = item.color;
  d.duration = Math.max(0.25, Math.min(10, item.endMs / 1000));
  validate(d);
  return d;
}
