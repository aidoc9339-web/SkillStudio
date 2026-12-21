import { spec, signatures, route, period, cues } from "./signatures.mjs";
// Times are fractions of the entire cast. Local X right, Y up, -Z forward.
export const moves = [
  ...signatures.map((r) => r.slice(0, 4)),
  ["bolt", "전방 발사", "Straight bolt", 1],
  ["fan", "부채꼴 일제 사격", "Fan volley", 7],
  ["burst", "연속 사격", "Rapid volley", 6],
  ["rain", "화살비", "Arrow rain", 14],
  ["meteor", "운석 낙하", "Meteor fall", 1],
  ["storm", "낙뢰 지대", "Storm field", 9],
  ["nova", "시전자 중심 확산", "Radial burst", 16],
  ["spiral", "회오리 확산", "Spiral burst", 12],
  ["ring", "충격파 고리", "Shock ring", 1],
  ["arc", "포물선 폭탄", "Lobbed bombs", 3],
  ["return", "귀환 칼날", "Returning blades", 5],
  ["seek", "유도탄 수렴", "Converging bolts", 6],
  ["chain", "연쇄 번개", "Chain lightning", 5],
  ["twin", "이중 나선", "Double helix", 2],
  ["beam", "집중 광선", "Focused beam", 1],
  ["sweep", "부채꼴 광선", "Sweeping rays", 3],
  ["wall", "전방 장벽", "Rising wall", 9],
  ["spikes", "지면 가시 연쇄", "Spike line", 10],
  ["orbit", "공전 칼날", "Orbiting blades", 8],
  ["pull", "중력 흡입", "Gravity well", 14],
  ["heal", "회복의 샘", "Healing spring", 10],
  ["ward", "보호 결계", "Protective ward", 1],
  ["dash", "돌진 잔상", "Dash echoes", 5],
  ["leap", "도약 강타", "Leaping smash", 1],
  ["slash", "전방 검격", "Crescent cut", 3],
  ["whirl", "회전 베기", "Whirlwind", 4],
  ["wave", "파도 전진", "Rolling wave", 9],
  ["mine", "지뢰 연쇄", "Mine field", 7],
  ["vortex", "상승 토네이도", "Rising cyclone", 12],
  ["drain", "생명력 흡수", "Siphon", 8],
  ["satellite", "위성 포격", "Satellite fire", 6],
  ["crossfire", "십자 포위 사격", "Crossfire", 4],
];
export const themes = [
  ["ember", "불꽃", "Ember", "#ff491e", "#ffcf60"],
  ["frost", "서리", "Frost", "#48bfff", "#cefaff"],
  ["thunder", "뇌전", "Thunder", "#8552ff", "#65faff"],
  ["forest", "생명", "Verdant", "#26ed86", "#fff18a"],
  ["void", "공허", "Void", "#8753ff", "#fd62db"],
  ["sun", "성광", "Sun", "#ffa828", "#fffaca"],
  ["blood", "혈기", "Blood", "#ed1839", "#ff9165"],
  ["venom", "맹독", "Venom", "#9bff35", "#15c690"],
  ["tide", "해일", "Tide", "#125aff", "#52ffff"],
  ["moon", "월광", "Moon", "#c480ff", "#b2ecff"],
];
export const limits = {
  shots: [1, 24],
  range: [1, 20],
  altitude: [1, 15],
  angle: [0, 360],
  heading: [-180, 180],
  delay: [0, 0.32],
  radius: [0.2, 6],
};
export function checkCast(c) {
  if (
    !c ||
    !moves.some(([id]) => id === c.mode) ||
    !themes.some(([id]) => id === c.theme) ||
    !Number.isInteger(c.shots)
  )
    throw Error("Invalid cast mode, theme or shots");
  if (spec(c.mode) && c.shots !== spec(c.mode)[3])
    throw Error("This choreography requires " + spec(c.mode)[3] + " tracks");
  if (c.mode === "chain" && c.shots > 12)
    throw Error("Chain supports 1–12 links");
  for (const [k, [min, max]] of Object.entries(limits))
    if (!Number.isFinite(c[k]) || c[k] < min || c[k] > max)
      throw Error(k + " must be " + min + "–" + max);
  if (
    Object.keys(c).some(
      (k) => !["mode", "theme", ...Object.keys(limits)].includes(k),
    )
  )
    throw Error("Unknown cast option");
}
const tau = 2 * Math.PI,
  rad = Math.PI / 180;
export const clamp = (t) => Math.max(0, Math.min(1, t));
export function timing(c, i) {
  if (spec(c.mode)) return period(c, i);
  const f = c.shots === 1 ? 0 : i / (c.shots - 1);
  if (c.mode === "chain")
    return [0.14 + (0.56 * i) / c.shots, 0.14 + (0.56 * (i + 1)) / c.shots];
  const start = 0.14 + c.delay * f;
  return [start, start + 0.56 - (c.shots > 1 ? c.delay * 0.65 : 0)];
}
export function position(c, i, t) {
  if (spec(c.mode)) return route(c, i, t);
  const { mode: m, range: r, altitude: h, shots: n, radius: w } = c;
  const f = n === 1 ? 0 : i / (n - 1) - 0.5,
    a = (tau * i) / n,
    b = f * c.angle * rad,
    s = Math.sin(Math.PI * t),
    q = t * t;
  const sin = Math.sin,
    cos = Math.cos;
  let x = 0,
    y = 1.1,
    z = -r * t;
  const ring = (d, angle, offset = 0) => {
    x = d * sin(angle);
    z = -d * cos(angle) + offset;
  };
  const scatter = (j) => {
    const alpha = j * 2.39996;
    ring(w * Math.sqrt(j / n), alpha, -r);
  };
  switch (m) {
    case "bolt":
    case "beam":
      x = 2 * f * w * t;
      break;
    case "burst":
      x = f * 0.45 * s;
      y += 0.3 * sin(i * 2) * s;
      break;
    case "fan":
      ring(r * t, b);
      break;
    case "rain":
    case "storm":
    case "meteor":
      scatter(i);
      y = h * (1 - q);
      if (m === "meteor") x -= r * 0.42 * (1 - t);
      break;
    case "nova":
      ring(r * t, a);
      break;
    case "spiral":
      ring(r * t, a + tau * t);
      y += s;
      break;
    case "ring":
      z = 0;
      y = 0.1;
      break;
    case "arc":
      x = w * 2 * f * t;
      y = 1.1 * (1 - t) + 4 * h * t * (1 - t);
      break;
    case "return":
      ring(r * s, b);
      x += sin(tau * t) * w * 0.54;
      break;
    case "seek":
      x = 2 * w * f * s * 2;
      y += s * (0.6 + h * (0.5 + f) * 0.48);
      break;
    case "chain": {
      const at = (j) =>
        j === 0 ? [0, 0] : [j === n ? 0 : (j % 2 ? 1 : -1) * w, (-r * j) / n];
      const p = at(i),
        v = at(i + 1);
      x = p[0] + (v[0] - p[0]) * t;
      z = p[1] + (v[1] - p[1]) * t;
      break;
    }
    case "twin":
      x = w * s * sin(a + 2 * tau * t);
      y += w * 0.5 * s * cos(a + 2 * tau * t);
      break;
    case "sweep":
      ring(r, (t - 0.5 + f * 0.4) * c.angle * rad);
      break;
    case "wall":
      x = w * 2 * f;
      z = -r;
      y = h * t * 0.55;
      break;
    case "spikes":
      z = (-r * (i + 1)) / n;
      y = h * 0.5 * s;
      break;
    case "orbit":
      ring(w, a + tau * t);
      y += 0.35 * sin(a + tau * t);
      break;
    case "pull":
      ring(r * (1 - t), a + t * 3, -r);
      break;
    case "heal":
      ring(w * (1 - 0.7 * t), a + t * 2);
      y = h * t;
      break;
    case "ward":
      z = 0;
      y = 1.2;
      break;
    case "dash":
      z = -r * (1 - (1 - t) ** 3);
      y = 0.75;
      break;
    case "leap":
      y = 1 - t + 4 * h * t * (1 - t);
      break;
    case "slash":
      ring(w, (t - 0.5) * c.angle * rad);
      y += f + 0.54 * cos(Math.PI * t);
      break;
    case "whirl":
      ring(w, a + tau * t * 2);
      y += 0.55 * sin(a + tau * t * 2);
      break;
    case "wave":
      x = 2 * w * f;
      y = 0.3 + 1.6 * Math.abs(sin(tau * t + f * 2));
      break;
    case "mine":
      scatter(i);
      y = 0.15 + 0.3 * s;
      break;
    case "vortex":
      ring(w * (0.25 + t), a + tau * t * 2, -r);
      y = t * h;
      break;
    case "drain":
      z = -r * (1 - t);
      x = w * s * sin(a + tau * t);
      y += s * cos(a + tau * t);
      break;
    case "satellite":
      x = cos(a) * w * (1 - t);
      y += h * (1 - t);
      z += sin(a) * w * (1 - t);
      break;
    case "crossfire":
      ring(w * 2 * (1 - t), a, -r);
      break;
  }
  const u = c.heading * rad;
  return [x * cos(u) - z * sin(u), y, z * cos(u) + x * sin(u)];
}
export function events(d) {
  if (!d.cast) throw Error("Requires a staged cast");
  const c = d.cast;
  checkCast(c);
  return Array.from({ length: c.shots }, (_, i) => {
    const [a, b] = timing(c, i);
    return {
      shot: i + 1,
      ...(spec(c.mode) ? cues(c, i) : {}),
      launchSeconds: a * d.duration,
      endSeconds: b * d.duration,
      from: position(c, i, 0),
      to: position(c, i, 1),
      samples: Array.from({ length: 33 }, (_, j) => position(c, i, j / 32)),
    };
  });
}
