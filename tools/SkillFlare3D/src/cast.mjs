import { family } from "./expansion.mjs";
import { ensemble } from "./ensemble.mjs";
import { spec } from "./signatures.mjs";
import { layer, preset, validate } from "./recipes.mjs";
import { moves, themes, checkCast } from "./paths.mjs";
export function cast(options = {}) {
  const mode = options.mode ?? "bolt";
  const row = moves.find((r) => r[0] === mode);
  if (!row) throw Error("Unknown cast mode");
  const is = (...ids) => ids.includes(mode);
  const c = {
    mode,
    theme: is("heal", "drain")
      ? "forest"
      : is("storm", "chain", "beam", "twin")
        ? "thunder"
        : is("rain", "wall", "spikes")
          ? "frost"
          : is("ward", "ring")
            ? "sun"
            : is("return", "orbit", "slash", "whirl")
              ? "moon"
              : is("pull", "satellite", "vortex")
                ? "void"
                : "ember",
    shots: row[3],
    range: is("nova", "spiral", "ring", "pull") ? 4 : 7,
    altitude: 5,
    radius: 2,
    heading: 0,
    angle: mode === "slash" ? 145 : 80,
    delay: is("burst", "rain", "storm", "spikes", "mine", "dash")
      ? 0.31
      : is("slash", "satellite", "arc")
        ? 0.15
        : 0,
    ...(spec(mode)
      ? {
          theme: spec(mode)[4],
          range: ["loom", "kiln", "spindle"].includes(mode) ? 4 : 7,
          altitude: mode === "sunpod" ? 2.3 : 5,
          radius: mode === "sleet" ? 3 : 2,
        }
      : {}),
    ...(family(mode)
      ? {
          range: mode === "shears" ? 4 : 5,
          radius: mode === "seraph" ? 1.5 : 2.1,
          altitude: 3.6,
        }
      : {}),
    ...options,
  };
  checkCast(c);
  if (spec(mode)) return ensemble(c);
  const [, , title, a, b] = themes.find((r) => r[0] === c.theme);
  const d = preset();
  d.cast = c;
  d.name = title + " / " + row[2];
  d.duration = 2.2;
  d.fps = 30;
  d.bloom = 0.85;
  const L = (type, color, size, role, extra = {}) =>
    layer(type, { color, size, count: c.shots, role, spin: 0, ...extra });
  const blade = is(
    "return",
    "orbit",
    "slash",
    "whirl",
    "wall",
    "spikes",
    "rain",
  );
  const line = is("beam", "chain", "storm", "sweep");
  const kind =
    mode === "ward"
      ? "aegis"
      : mode === "ring"
        ? "nova"
        : mode === "heal"
          ? "cross"
          : mode === "mine"
            ? "star"
            : blade
              ? "sword"
              : "comet";
  d.layers = [
    layer("seal", { color: a, start: 0, end: 0.52, size: 0.59 }),
    layer("embers", { color: b, count: 20, size: 0.48, end: 0.48 }),
  ];
  if (
    is("meteor", "storm", "rain", "arc", "leap", "mine", "satellite", "spikes")
  )
    d.layers.push(L("nova", a, 0.32, "mark"));
  if (line)
    d.layers.push(
      L(
        mode === "storm" || mode === "chain" ? "lightning" : "beam",
        a,
        1.65,
        "link",
      ),
    );
  d.layers.push(
    L(
      kind,
      b,
      is("ward", "ring") ? 1 : blade ? 0.87 : mode === "meteor" ? 1.65 : 0.82,
      "head",
    ),
  );
  if (!is("ward", "ring", "mine", "wall", "spikes")) {
    for (let k = 1; k <= 3; k++)
      d.layers.push(L("beam", k === 1 ? b : a, (4 - k) * 0.8, "trail" + k));
  }
  d.layers.push(
    L("nova", a, c.shots === 1 ? 1 : 0.34, "impact"),
    L("star", b, c.shots === 1 ? 1 : 0.55, "flash", { spin: 1 }),
  );
  const accents = {
    ember: "shards",
    frost: "sword",
    thunder: "lightning",
    forest: "petal",
    void: "slash",
    sun: "star",
    blood: "slash",
    venom: "helix",
    tide: "nova",
    moon: "orbit",
  };
  d.layers.push(
    layer(accents[c.theme], {
      color: a,
      start: 0.02,
      end: 0.46,
      size: 0.47,
      spin: 0.6,
    }),
  );
  if (c.shots <= 6)
    d.layers.push(L("embers", b, 0.72, "sparks", { count: c.shots * 12 }));
  validate(d);
  return d;
}
