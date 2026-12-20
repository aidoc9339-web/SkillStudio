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
    tolerancePct: { type: "number", minimum: 0, maximum: 1000000000 },
    before: {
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
        },
        required: ["id", "name", "damage", "mana", "cooldownMs", "hits"],
        additionalProperties: false,
      },
      minItems: 0,
      maxItems: 500,
    },
    after: {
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
        },
        required: ["id", "name", "damage", "mana", "cooldownMs", "hits"],
        additionalProperties: false,
      },
      minItems: 0,
      maxItems: 500,
    },
  },
  required: ["version", "tolerancePct", "before", "after"],
  additionalProperties: false,
};
function compute(d, { flag, point, file }) {
  const old = byId(d.before),
    next = byId(d.after),
    changes = [];
  const rate = (s) =>
    s.cooldownMs ? (1000 * s.hits * s.damage) / s.cooldownMs : null;
  let added = 0,
    removed = 0,
    changed = 0;
  for (const id of new Set([...old.keys(), ...next.keys()])) {
    const a = old.get(id),
      b = next.get(id);
    if (!a || !b) {
      if (!a) added++;
      else {
        removed++;
        flag("REMOVED", id, a.name);
      }
      changes.push({ id, kind: a ? "removed" : "added", value: a || b });
      point(id, 0, a ? "REMOVED" : "ADDED");
      continue;
    }
    const diff = [];
    for (const k of [
      "name",
      "damage",
      "hits",
      "cooldownMs",
      "mana",
      "nominalDps",
    ]) {
      const before = k === "nominalDps" ? rate(a) : a[k],
        after = k === "nominalDps" ? rate(b) : b[k];
      if (before === after) continue;
      const pct =
        typeof before === "number" && typeof after === "number" && before !== 0
          ? round((after / before - 1) * 100)
          : null;
      diff.push({ k, before, after, pct });
      if (k !== "name" && (pct === null || Math.abs(pct) > d.tolerancePct)) {
        const worse =
          k === "mana" || k === "cooldownMs" ? after > before : after < before;
        flag(
          pct === null ? "BASELINE_CHANGE" : worse ? "REGRESSION" : "INCREASE",
          id + "." + k,
          { before, after, pct },
        );
      }
    }
    if (diff.length) {
      changed++;
      changes.push({ id, kind: "changed", diff });
    }
    const base = rate(a),
      value = rate(b);
    point(
      id,
      base && value !== null ? (value / base - 1) * 100 : 0,
      diff.map((v) => v.k).join(", ") || "=",
    );
  }
  file("changes.json", changes);
  return { metrics: { added, removed, changed }, changes };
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
    tolerancePct: 10,
    before: skills,
    after: rows(second),
  };
  run(d);
  return d;
}
const api = { schema, run, compile, revise, fromForge };
if (typeof module !== "undefined") module.exports = api;
