"use strict";
function assert(ok, msg) {
  if (!ok) throw Error(msg);
}
const unique = (arr) => new Set(arr).size === arr.length;
const idRule = { type: "string", pattern: "^[a-z][a-z0-9_]{0,39}$" };
const nameRule = {
  type: "string",
  pattern: "^\\S(?:[^\\u0000-\\u001f]*\\S)?$",
  minLength: 1,
  maxLength: 80,
};
const num = (minimum = 0, maximum = 600000, type = "integer") => ({
  type,
  minimum,
  maximum,
});
const str = { type: "string" };
const obj = (properties) => ({
  type: "object",
  properties,
  required: Object.keys(properties),
  additionalProperties: false,
});
const arr = (items, minItems = 0, maxItems = 500) => ({
  type: "array",
  items,
  minItems,
  maxItems,
});
function check(v, r, path = "$") {
  const need = (ok, why) => assert(ok, path + " " + why);
  if (r.const !== undefined) need(v === r.const, "expected " + r.const);
  if (r.enum) need(r.enum.includes(v), "expected " + r.enum.join("|"));
  switch (r.type) {
    case "object":
      need(v && typeof v === "object" && !Array.isArray(v), "expected object");
      for (const k of Object.keys(v))
        need(Object.hasOwn(r.properties, k), "unknown field " + k);
      for (const [k, sub] of Object.entries(r.properties))
        check(v[k], sub, path + "." + k);
      break;
    case "array":
      need(
        Array.isArray(v) && v.length >= r.minItems && v.length <= r.maxItems,
        "expected " + r.minItems + ".." + r.maxItems + " items",
      );
      v.forEach((a, i) => check(a, r.items, path + "[" + i + "]"));
      break;
    case "string":
      need(
        typeof v === "string" &&
          (!r.pattern || new RegExp(r.pattern).test(v)) &&
          (!r.maxLength || [...v].length <= r.maxLength),
        "invalid string",
      );
      break;
    case "integer":
    case "number":
      need(
        Number.isFinite(v) &&
          (r.type !== "integer" || Number.isInteger(v)) &&
          v >= r.minimum &&
          v <= r.maximum,
        "expected " + r.type + " " + r.minimum + ".." + r.maximum,
      );
      break;
    case "boolean":
      need(typeof v === "boolean", "expected boolean");
      break;
  }
}

const round = (x) => Math.round(x * 1e6) / 1e6;
const present = (a, key) =>
  assert(unique(a.map((s) => s[key])), "Duplicate " + key);
const byId = (a) => {
  present(a, "id");
  return new Map(a.map((s) => [s.id, s]));
};
function run(data) {
  check(data, schema);
  const issues = [],
    points = [],
    exports = {};
  const flag = (code, item, detail) => issues.push({ code, item, detail });
  const point = (label, value, note) =>
    points.push({
      label: String(label),
      value: round(value),
      note: String(note),
    });
  const file = (key, value) => (exports[key] = value);
  const details = compute(data, { flag, point, file });
  return {
    status: issues.length ? "review" : "valid",
    issues,
    points,
    ...details,
    artifacts: exports,
  };
}
function compile(data) {
  const { artifacts, ...report } = run(data);
  return { "engine/input.json": data, "review.json": report, ...artifacts };
}
function revise(data, edits) {
  assert(Array.isArray(edits) && edits.length > 0, "Expected edits[]");
  const result = structuredClone(data);
  for (const edit of edits) {
    const { path, before, after } = edit;
    assert(
      Array.isArray(path) && path.length && path.length <= 3,
      "Use a path array",
    );
    let parent = result;
    for (let i = 0; i < path.length; i++) {
      const key = path[i];
      assert(
        parent &&
          typeof parent === "object" &&
          Object.hasOwn(parent, key) &&
          (Array.isArray(parent)
            ? Number.isSafeInteger(key)
            : typeof key === "string"),
        "Invalid path",
      );
      if (i === path.length - 1) {
        assert(
          JSON.stringify(parent[key]) === JSON.stringify(before),
          "Stale value at " + path.join("."),
        );
        parent[key] = after;
      } else parent = parent[key];
    }
  }
  run(result);
  return result;
}

const schema = {
  type: "object",
  properties: {
    version: { const: 1 },
    source: { enum: ["unity", "godot", "unreal"] },
    target: { enum: ["unity", "godot", "unreal"] },
    pixelsPerMeter: { type: "number", minimum: 0.001, maximum: 10000000 },
    skills: {
      type: "array",
      items: {
        type: "object",
        properties: {
          id: {
            type: "string",
            maxLength: 500,
            pattern: "^[A-Za-z_][a-zA-Z0-9_-]{0,63}$",
          },
          name: { type: "string", maxLength: 500, pattern: "\\S" },
          x: {
            type: "number",
            minimum: -1000000000000,
            maximum: 1000000000000,
          },
          y: {
            type: "number",
            minimum: -1000000000000,
            maximum: 1000000000000,
          },
          z: {
            type: "number",
            minimum: -1000000000000,
            maximum: 1000000000000,
          },
          radius: { type: "number", minimum: 0, maximum: 1000000000 },
          cooldown: { type: "number", minimum: 0, maximum: 1000000000000 },
          damage: { type: "number", minimum: 0, maximum: 1000000000 },
          mana: { type: "number", minimum: 0, maximum: 1000000000 },
          hits: { type: "integer", minimum: 1, maximum: 10000 },
        },
        required: [
          "id",
          "name",
          "x",
          "y",
          "z",
          "radius",
          "cooldown",
          "damage",
          "mana",
          "hits",
        ],
        additionalProperties: false,
      },
      minItems: 1,
      maxItems: 500,
    },
  },
  required: ["version", "source", "target", "pixelsPerMeter", "skills"],
  additionalProperties: false,
};
function compute(d, { flag, point, file }) {
  byId(d.skills);
  const units = { unity: 1, godot: d.pixelsPerMeter, unreal: 100 };
  function convert(s, from, to) {
    const u = units[from],
      v = units[to];
    assert(
      from === "unreal" ? s.y === 0 : s.z === 0,
      s.id + ": non-planar coordinates",
    );
    const x = s.x / u,
      y = from === "unreal" ? s.z / u : from === "godot" ? -s.y / u : s.y / u;
    const seconds = from === "godot" ? s.cooldown / 1000 : s.cooldown;
    return {
      ...s,
      x: x * v,
      y: to === "unreal" ? 0 : (to === "godot" ? -y : y) * v,
      z: to === "unreal" ? y * v : 0,
      radius: (s.radius * v) / u,
      cooldown: to === "godot" ? seconds * 1000 : seconds,
    };
  }
  let worst = 0;
  const skills = d.skills.map((s) => {
    const out = convert(s, d.source, d.target),
      back = convert(out, d.target, d.source);
    const err = Math.max(
      ...["x", "y", "z", "radius", "cooldown"].map((k) =>
        Math.abs(s[k] - back[k]),
      ),
    );
    worst = Math.max(err, worst);
    if (err > 1e-7) flag("PRECISION", s.id, err);
    point(
      s.name,
      out.radius,
      "(" + [out.x, out.y, out.z].map(round).join(", ") + ")",
    );
    return out;
  });
  if (d.source === d.target)
    flag("NO_CHANGE", d.source, "Same source and target");
  const converted = { ...d, source: d.target, target: d.source, skills };
  check(converted, schema);
  file("converted.json", converted);
  file("mapping.json", {
    from: d.source,
    to: d.target,
    pixelsPerMeter: d.pixelsPerMeter,
    roundTripMaxError: worst,
    fields: ["x", "y", "z", "radius", "cooldown"],
  });
  return {
    metrics: {
      rows: skills.length,
      distanceScale: round(units[d.target] / units[d.source]),
      maxError: worst,
    },
    converted,
  };
}
function fromForge(src, second) {
  function rows(c) {
    assert(
      c?.version === 1 && Array.isArray(c.skills),
      "Expected Forge catalog",
    );
    return c.skills.map(({ id, name, damage, mana, cooldownMs, hits }) => ({
      id,
      name,
      damage,
      mana,
      cooldownMs,
      hits,
    }));
  }
  const skills = rows(src);
  const d = {
    version: 1,
    source: "unity",
    target: "godot",
    pixelsPerMeter: 100,
    skills: src.skills.map(
      ({ id, name, x, y, radius, cooldownMs, damage, mana, hits }) => ({
        id,
        name,
        x,
        y,
        z: 0,
        radius,
        cooldown: cooldownMs / 1000,
        damage,
        mana,
        hits,
      }),
    ),
  };
  run(d);
  return d;
}
const api = { schema, run, compile, revise, fromForge };
if (typeof module !== "undefined") module.exports = api;
