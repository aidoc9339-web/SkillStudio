import data from "./catalog.json" with { type: "json" };
import { layer, preset, validate } from "./recipes.mjs";
export const { forms, elements, motions, genres, entries } = data;
export const library = [];
function add(f, e, m, g = "") {
  const code = "SF" + String(library.length + 1).padStart(4, "0");
  const a = forms[f],
    b = elements[e];
  library.push({
    code,
    form: a[0],
    element: b[0],
    motion: m[0],
    genre: g,
    ko: (g ? m[1] : b[1]) + " · " + a[1] + (g ? "" : " · " + m[1]),
    en: (g ? m[2] : b[2]) + " · " + a[2] + (g ? "" : " · " + m[2]),
  });
}
for (const group of [
  motions.slice(0, 10),
  motions.slice(10, 13),
  motions.slice(13),
])
  for (let f = 0; f < 10; f++)
    for (let e = 0; e < 10; e++) for (const m of group) add(f, e, m);
for (const [i, r] of entries.entries())
  for (let f = 0; f < 10; f++)
    add(f, (i + f) % 10, [r.motion, r.ko, r.en], r.genre);
export function search(query = "") {
  const words = query.toLowerCase().trim().split(/\s+/);
  return library.filter((r) => {
    const line = Object.values(r).join(" ").toLowerCase();
    return words.every((w) => line.includes(w));
  });
}
const palette = [
  "76eafa ffa06f helix",
  "ff462a b782ff lightning",
  "a772ff ff515a slash",
  "ff5983 ffbe5c petal",
  "55dfff e5faff shards",
  "896fff 56afff aegis",
  "9afaff f1a3ff petal",
  "b345ff 71fcff beam",
  "c2ff50 ffea84 sword",
  "61ffa5 c456ff embers",
];
const base = [
  ["nova", "shards"],
  ["slash", "sword"],
  ["core", "embers"],
  ["lightning", "nova"],
  ["petal", "cross"],
  ["helix", "orbit"],
  ["aegis", "seal"],
  ["comet", "shards"],
  ["sword", "slash"],
  ["star", "orbit"],
];
const motifs =
  "star aegis petal seal helix sword beam aegis seal lightning sword petal sword helix seal beam aegis sword slash nova core seal beam sword star nova sword aegis slash comet beam orbit seal helix lightning petal sword petal helix slash core sword star orbit slash card card card card card core beam shards core nova nova beam star beam orbit beam slash helix seal nova core comet aegis star core petal sword lightning nova orbit seal sword beam core comet petal beam star helix petal slash seal core helix beam shards nova helix shards sword nova slash seal star seal".split(
    " ",
  );
export function compose({ form, element, motion, seed = 73 }) {
  const index = (arr, k) => arr.findIndex((x) => x[0] === k);
  const f = index(forms, form),
    e = index(elements, element),
    j = entries.findIndex((x) => x.motion === motion),
    m = index(motions, motion);
  if (f < 0 || e < 0 || (j < 0 && m < 0))
    throw Error("Unknown form, element or motion");
  const [a, b, c] = palette[e].split(" "),
    [body, tail] = base[f];
  const path = j < 0 ? motion : paths[j];
  const d = preset();
  d.seed = seed;
  d.duration = j < 0 ? 2.4 : 2.8;
  d.name = [
    elements[e][2],
    forms[f][2],
    j < 0 ? motions[m][2] : entries[j].en,
  ].join(" / ");
  const L = (type, color, size, start, end, extra = {}) =>
    layer(type, { color: "#" + color, size, start, end, ...extra });
  d.layers = [
    L("seal", b, 0.58, 0, 0.34, { spin: -0.26 }),
    L(body, a, 0.88, 0.1, 0.94, { path, travel: 1 }),
    L(tail, b, 0.83, 0.18, 1, { path, travel: 1, spin: -0.6 }),
    L(c, b, 0.68, 0.25, 0.94, { path, travel: 1, spin: 1 + e * 0.12 }),
    L("nova", a, 1, 0.68, 1, { count: 2, path, travel: 1 }),
    L("embers", b, 0.83, 0.22, 1, { count: 24, path, travel: 1 }),
  ];
  if (j >= 0)
    d.layers.push(
      L(motifs[j], entries[j].color.slice(1), 1.12, 0.06, 0.96, {
        path,
        travel: 1,
        yaw: (j % 5) * 30,
        spin: ((j % 5) - 2) * 0.42,
      }),
    );
  validate(d);
  return d;
}
export function byCode(code) {
  const r = library[Number(code.slice(2)) - 1];
  if (!r || r.code !== code) throw Error("Unknown SF code");
  const d = compose({ ...r, seed: 73 + Number(code.slice(2)) });
  d.name = r.code + " " + r.en;
  return d;
}
const paths = `orbit rise fan fall spiral
return forward pulse swap chain
rain wave dash rise spin
rise return fan fall pulse
forward pulse spikes implosion rise
rain rise spikes fan fall
forward orbit spin swap meteor
radial rain implosion wave swing
arc orbit radial swap implosion
rise fan fall implosion sweep
chain sweep fall swap rain
pulse spikes wave forward spin
dash swing forward still pulse
swing meteor return sweep arc
arc return dash fall swap
still implosion pulse rise rain
rise rain fall arc orbit
fan forward pulse wave spin
radial wave spiral spikes rise
pulse fan implosion radial orbit`
  .trim()
  .split(/\s+/);
