import { additions, family, schedule, track, isBranch } from "./expansion.mjs";
// Original short choreographies. Shot zero is the source when a pattern branches.
// id, name, title, tracks, palette, motif, duration, description, engine intent
export const signatures = [
  [
    "loom",
    "갈대날 직조",
    "Reed Loom",
    4,
    "forest",
    "hook",
    2.8,
    "전진하며 갈고리 날이 교차합니다.",
    "moving channel",
    "sweep",
  ],
  [
    "driftglass",
    "유빙 등대",
    "Driftglass Beacon",
    17,
    "frost",
    "comet",
    3,
    "이동하는 등대가 파편을 뿌리고 종점에서 개화합니다.",
    "moving emitter",
    "fragment",
  ],
  [
    "cinderbeds",
    "잿빛 씨앗밭",
    "Ashseed Garden",
    7,
    "blood",
    "bud",
    2.8,
    "휴면 씨앗이 차례로 터지며 다음 씨앗을 깨웁니다.",
    "chain dormant seeds",
    "detonate",
  ],
  [
    "chimes",
    "황동 별종",
    "Brass Chimes",
    5,
    "sun",
    "chime",
    3,
    "종 모양 추들이 나선을 그리며 멀어집니다.",
    "expanding spiral",
    "resonate",
  ],
  [
    "spindle",
    "맥동 물레",
    "Pulse Spindle",
    9,
    "moon",
    "star",
    3.2,
    "전진하는 회전축에서 리듬에 맞춰 별을 발사합니다.",
    "periodic trigger",
    "trigger",
  ],
  [
    "seedbow",
    "갈림꽃 활",
    "Forkbloom",
    13,
    "venom",
    "hook",
    2.4,
    "목표점에서 꽃봉오리가 갈라져 낫날이 퍼집니다.",
    "impact split",
    "split",
  ],
  [
    "kiln",
    "걸어가는 가마",
    "Walking Kiln",
    12,
    "ember",
    "bud",
    3.6,
    "걸음을 따라 불씨의 원이 이동합니다.",
    "moving aura",
    "burn",
  ],
  [
    "relay",
    "도선 바늘",
    "Relay Needle",
    5,
    "thunder",
    "comet",
    2.3,
    "첫 바늘이 닿으면 전류가 주변 표식을 이어 갑니다.",
    "hit relay",
    "jump",
  ],
  [
    "ram",
    "파도쇄기",
    "Tide Ram",
    1,
    "tide",
    "hook",
    1.6,
    "파도 쐐기가 돌진해 끝에서 물결을 일으킵니다.",
    "rush and stagger",
    "stagger",
  ],
  [
    "sleet",
    "유리비 정원",
    "Glassrain Court",
    20,
    "frost",
    "chime",
    3.6,
    "바닥 문양 안에 유리 종이 엇갈려 떨어집니다.",
    "slow field",
    "chill",
  ],
  [
    "sunpod",
    "해씨 점화",
    "Sunpod Ignition",
    1,
    "ember",
    "bud",
    2.5,
    "응축한 불씨가 탄도를 따라가며 폭발합니다.",
    "charged projectile",
    "burst",
  ],
  [
    "haven",
    "겹잎 피난처",
    "Folded Haven",
    8,
    "sun",
    "hook",
    3.4,
    "겹잎이 차례로 닫혀 시전자를 감쌉니다.",
    "temporary protection",
    "guard",
  ],
  [
    "ink",
    "먹빛 매듭",
    "Ink Knot",
    3,
    "void",
    "bud",
    2.1,
    "어둠의 세 가닥이 한 지점으로 수렴합니다.",
    "converge",
    "bind",
  ],
  [
    "moths",
    "달실 정찰대",
    "Moonthread Scouts",
    7,
    "moon",
    "comet",
    3.6,
    "날개 달린 등불이 떠올라 작은 별을 연속 발사합니다.",
    "summon and volley",
    "assist",
  ],
];
signatures.push(...additions);
export const spec = (m) => signatures.find((r) => r[0] === m);
const tau = 2 * Math.PI,
  { sin, cos } = Math;
export const rooted = (m) =>
  isBranch(m) ||
  ["driftglass", "spindle", "seedbow", "relay", "moths"].includes(m);
export function period(c, i) {
  if (family(c.mode)) return schedule(c, i);
  const n = c.shots,
    m = c.mode,
    f = i / Math.max(1, n - 1);
  if (m === "driftglass") {
    const a =
      i <= Math.floor(n * 0.65)
        ? 0.15 + (0.48 * (i - 1)) / Math.max(1, Math.floor(n * 0.65))
        : 0.64;
    return i ? [a, a + 0.19] : [0.1, 0.64];
  }
  if (m === "spindle" || m === "moths") {
    const a = 0.22 + (0.45 * (i - 1)) / Math.max(1, n - 2);
    return i ? [a, a + 0.18] : [0.08, 0.86];
  }
  if (m === "seedbow") return i ? [0.46, 0.81] : [0.1, 0.46];
  if (m === "relay")
    return i
      ? [0.35 + (0.46 * (i - 1)) / (n - 1), 0.35 + (0.46 * i) / (n - 1)]
      : [0.1, 0.35];
  if (m === "cinderbeds") {
    const a = 0.08 + (0.7 * i) / n;
    return [a, a + 0.7 / n];
  }
  if (m === "sleet") {
    const a = 0.1 + 0.49 * f;
    return [a, a + 0.23];
  }
  if (m === "ram") return [0.19, 0.57];
  if (m === "sunpod") return [0.32, 0.7];
  return [0.1, 0.82];
}
export function centre(c, time) {
  const t = Math.max(0, Math.min(1, (time - 0.1) / 0.72));
  const f =
    c.mode === "ram"
      ? Math.min(1, Math.max(0, (time - 0.19) / 0.38)) ** 0.65
      : ["loom", "kiln", "spindle"].includes(c.mode)
        ? t
        : 0;
  const u = (c.heading * Math.PI) / 180;
  return [c.range * f * sin(u), 0, -c.range * f * cos(u)];
}
export function route(c, i, t) {
  if (family(c.mode)) return track(c, i, t);
  const { mode: m, range: r, shots: n, radius: w, altitude: h } = c;
  const a = (tau * i) / n,
    b = (tau * (i - 1)) / Math.max(1, n - 1),
    q = sin(Math.PI * t);
  let x = 0,
    y = 1.12,
    z = -r * t;
  const ring = (radius, dir, offset = 0) => {
    x = radius * sin(dir);
    z = offset - radius * cos(dir);
  };
  if (m === "loom") {
    ring(w * (0.7 + 0.3 * q), a + tau * t * 2.5, -r * t);
    y += 0.47 * sin(a + tau * t * 2);
  }
  if (m === "driftglass" && i) {
    const s = (period(c, i)[0] - 0.1) / 0.54;
    ring(w * 1.6 * t, i * 2.4, -r * s);
    y += 0.52 * q * sin(i * 3.1);
  }
  if (m === "cinderbeds") {
    x = w * sin(i * 2.4);
    z = (-r * (i + 1)) / n;
    y = 0.18 + 0.38 * t;
  }
  if (m === "chimes") {
    ring(w * (0.15 + 1.65 * t), a + tau * 1.85 * t);
    y += 0.34 * sin(a + t * tau);
  }
  if (m === "spindle" || m === "moths") {
    const pivot = (v) =>
      m === "moths"
        ? [1.2 * cos(tau * v), 1.3 + 1.1 * sin(v * Math.PI), 0.9 * sin(tau * v)]
        : [0, 1.12, -r * Math.max(0, Math.min(1, (v * 0.78 - 0.02) / 0.72))];
    if (!i) [x, y, z] = pivot(t);
    else {
      const [px, py, pz] = pivot((period(c, i)[0] - 0.08) / 0.78);
      x = px + (m === "moths" ? w * sin(i * 2.4) - px : w * 1.5 * sin(b)) * t;
      z = pz + (m === "moths" ? -r - pz : -w * 1.5 * cos(b)) * t;
      y = py * (1 - t) + t + 0.44 * q;
    }
  }
  if (m === "seedbow" && i) {
    ring(w * 1.65 * t, b, -r);
    y += 0.56 * q;
  }
  if (m === "kiln") {
    ring(w * (1 + 0.07 * sin(t * tau * 4)), a + tau * t, -r * t);
    y = 0.35 + 0.23 * sin(3 * a + tau * 3 * t);
  }
  if (m === "relay") {
    const p = (j) =>
      j < 0
        ? [0, 0]
        : j === 0
          ? [0, -r]
          : [w * sin(j * 2.4), -r + w * cos(j * 2.4)];
    const A = p(i - 1),
      B = p(i);
    x = A[0] + (B[0] - A[0]) * t;
    z = A[1] + (B[1] - A[1]) * t;
  }
  if (m === "ram") z = -r * t ** 0.65;
  if (m === "sleet") {
    ring(w * Math.sqrt(i / n), i * 2.39996, -r);
    x += 0.5 * (1 - t);
    y = h * (1 - t * t);
  }
  if (m === "sunpod") {
    y = 1.12 * (1 - t) + 4 * h * t * (1 - t);
  }
  if (m === "haven") {
    ring(w * (1 - 0.44 * q), a + tau * 0.27 * t);
    y += 0.54 * q;
  }
  if (m === "ink") {
    ring(w * q, a + tau * t, -r * t);
    y += 0.52 * q * sin(a + tau * t);
  }
  const u = (c.heading * Math.PI) / 180;
  return [x * cos(u) - z * sin(u), y, z * cos(u) + x * sin(u)];
}
export function cues(c, i) {
  const m = c.mode,
    parent =
      i && rooted(m)
        ? m === "relay"
          ? i
          : 1
        : i && m === "cinderbeds"
          ? i
          : null;
  return {
    parentShot: parent,
    intent: spec(m)[7],
    phase: rooted(m) && !i ? "source" : spec(m)[8],
  };
}
