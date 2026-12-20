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
    manaPerSec: { type: "number", minimum: 0, maximum: 1000000000 },
    maxSize: { type: "integer", minimum: 2, maximum: 3 },
    limit: { type: "integer", minimum: 1, maximum: 500 },
    warningPct: { type: "number", minimum: 0, maximum: 1000000000 },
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
          damage: { type: "number", minimum: 0, maximum: 1000000000 },
          mana: { type: "number", minimum: 0, maximum: 1000000000 },
          cooldownMs: { type: "integer", minimum: 0, maximum: 1000000000 },
          hits: { type: "integer", minimum: 1, maximum: 10000 },
          uptimePct: { type: "number", minimum: 0, maximum: 100 },
        },
        required: [
          "id",
          "name",
          "damage",
          "mana",
          "cooldownMs",
          "hits",
          "uptimePct",
        ],
        additionalProperties: false,
      },
      minItems: 1,
      maxItems: 500,
    },
    effects: {
      type: "array",
      items: {
        type: "object",
        properties: {
          from: { type: "string", maxLength: 500, pattern: "\\S" },
          to: { type: "string", maxLength: 500, pattern: "\\S" },
          bonusPct: { type: "number", minimum: -100, maximum: 1000 },
        },
        required: ["from", "to", "bonusPct"],
        additionalProperties: false,
      },
      minItems: 0,
      maxItems: 5000,
    },
  },
  required: [
    "version",
    "manaPerSec",
    "maxSize",
    "limit",
    "warningPct",
    "skills",
    "effects",
  ],
  additionalProperties: false,
};
function compute(d, { flag, point, file }) {
  const map = byId(d.skills),
    effects = new Map();
  for (const e of d.effects) {
    assert(
      map.has(e.from) && map.has(e.to) && e.from !== e.to,
      "Unknown or self effect",
    );
    const key = JSON.stringify([e.from, e.to]);
    assert(!effects.has(key), "Duplicate edge");
    effects.set(key, e.bonusPct);
  }
  const n = d.skills.length;
  assert(
    d.maxSize === 2 || n <= 120,
    "Triples support at most 120 skills. Use pairs for up to 500.",
  );
  assert(n >= 2, "Two skills required");
  const stats = d.skills.map((s) => {
    assert(s.cooldownMs > 0, "Positive cooldown required");
    const rate = (s.uptimePct * 10) / s.cooldownMs;
    return { ...s, base: rate * s.damage * s.hits, cost: rate * s.mana };
  });
  let tested = 0,
    alerts = 0,
    top = [],
    strongest = [];
  function evaluate(group) {
    tested++;
    const mana = group.reduce((a, s) => a + s.cost, 0),
      scale = mana ? Math.min(1, d.manaPerSec / mana) : 1;
    let base = 0,
      dps = 0;
    for (const s of group) {
      let mod = 0;
      for (const a of group)
        if (a !== s)
          mod +=
            ((effects.get(JSON.stringify([a.id, s.id])) || 0) * a.uptimePct) /
            100;
      base += s.base * scale;
      dps += s.base * scale * Math.max(0, 1 + mod / 100);
    }
    const gain = base ? (dps / base - 1) * 100 : 0;
    if (gain > d.warningPct + 1e-8) alerts++;
    if (
      gain > 0 &&
      (strongest.length < d.limit || gain > strongest.at(-1).gainPct)
    ) {
      strongest.push({
        members: group.map((s) => s.id),
        gainPct: round(gain),
        dps: round(dps),
      });
      strongest.sort((a, b) => b.gainPct - a.gainPct);
      if (strongest.length > d.limit) strongest.pop();
    }
    if (top.length < d.limit || dps > top.at(-1).dps) {
      top.push({
        members: group.map((a) => a.id),
        dps,
        base,
        gainPct: round(gain),
        manaScale: round(scale),
      });
      top.sort((a, b) => b.dps - a.dps);
      if (top.length > d.limit) top.pop();
    }
  }
  for (let i = 0; i < n; i++)
    for (let j = i + 1; j < n; j++) {
      evaluate([stats[i], stats[j]]);
      if (d.maxSize === 3)
        for (let k = j + 1; k < n; k++)
          evaluate([stats[i], stats[j], stats[k]]);
    }
  for (const s of top)
    point(s.members.join(" + "), s.dps, s.gainPct + "% · MP ×" + s.manaScale);
  if (alerts) flag("AMPLIFIED", "all", alerts);
  file("ranking.json", top);
  file("amplifiers.json", strongest);
  return { metrics: { tested, alerts, bestDps: round(top[0].dps) }, top };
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
    manaPerSec: 20,
    maxSize: skills.length <= 120 ? 3 : 2,
    limit: 12,
    warningPct: 30,
    skills: skills.map((s) => ({ ...s, uptimePct: 100 })),
    effects: [],
  };
  run(d);
  return d;
}
const api = { schema, run, compile, revise, fromForge };
if (typeof module !== "undefined") module.exports = api;
