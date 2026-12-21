import { spec, rooted } from "./signatures.mjs";
import { layer, validate, preset } from "./recipes.mjs";
import { themes } from "./paths.mjs";
export function ensemble(c) {
  const m = c.mode,
    [, , title, , , type, duration] = spec(m);
  const [, , , a, b] = themes.find((v) => v[0] === c.theme);
  const d = preset();
  d.name = title;
  d.cast = c;
  d.duration = duration;
  d.fps = 36;
  d.bloom = 0.74;
  const is = (...ids) => ids.includes(m);
  const L = (role, type, color, size, extra = {}) =>
    layer(type, { role, count: c.shots, color, size, spin: 0, ...extra });
  const source = (type, color, size, extra) =>
    L("source", type, color, size, { count: 1, ...extra });
  d.layers = [
    layer("seal", { color: a, size: 0.49, end: 0.36 }),
    layer("embers", { count: 22, color: b, size: 0.48, end: 0.42 }),
    L(
      "head",
      type,
      b,
      is("ram", "sunpod")
        ? 1.2
        : is("sleet", "kiln", "spindle", "moths")
          ? 0.41
          : 0.75,
      { spin: type === "comet" ? 0 : 1 },
    ),
  ];
  if (is("driftglass", "seedbow", "sunpod", "ink"))
    d.layers.push(
      source("bud", a, 0.82, { spin: 1.5 }),
      source("aegis", b, 0.32, { spin: -0.72 }),
    );
  if (m === "moths")
    d.layers.push(source("moth", a, 1.4), source("bud", b, 0.36, { spin: 1 }));
  if (is("loom", "spindle", "kiln", "ram", "haven")) {
    d.layers.push(
      source("nova", a, c.radius * 0.5, { spin: 0.35 }),
      source(
        is("loom", "spindle", "ram") ? "slash" : "helix",
        b,
        c.radius * 0.46,
        { spin: is("loom", "spindle") ? 3 : 0.86 },
      ),
    );
  }
  if (m === "haven")
    d.layers.push(source("aegis", a, c.radius * 0.53, { spin: 0.42 }));
  if (is("sleet", "cinderbeds"))
    d.layers.push(L("mark", "nova", a, m === "sleet" ? 0.18 : 0.44));
  if (m === "sleet")
    d.layers.push(source("seal", b, c.radius / 2, { spin: 0.23 }));
  if (m === "relay") d.layers.push(L("link", "lightning", a, 1));
  if (!is("cinderbeds", "haven", "kiln", "relay"))
    for (let j = 1; j <= 3; j++)
      d.layers.push(L("trail" + j, "beam", j === 1 ? b : a, (4 - j) * 0.65));
  if (m === "sunpod")
    d.layers.push(layer("helix", { size: 0.6, end: 0.35, color: b }));
  if (m === "kiln")
    d.layers.push(source("seal", b, c.radius * 0.42, { spin: -0.3 }));
  d.layers.push(
    L(
      "impact",
      "nova",
      a,
      is("sunpod", "ram") ? 1.38 : m === "cinderbeds" ? 0.79 : 0.28,
    ),
    L("flash", "star", b, is("ram", "sunpod") ? 1.4 : 0.52, { spin: 1 }),
  );
  if (rooted(m)) d.layers.push(L("impact", "nova", b, 1.06, { count: 1 }));
  if (c.shots <= 8)
    d.layers.push(L("sparks", "embers", a, 1, { count: c.shots * 12 }));
  validate(d);
  return d;
}
