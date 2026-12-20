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
    range: { type: "number", minimum: 0, maximum: 1000000000 },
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
        },
        required: ["id", "name", "damage", "mana", "cooldownMs", "hits"],
        additionalProperties: false,
      },
      minItems: 1,
      maxItems: 500,
    },
    observed: {
      type: "array",
      items: {
        type: "object",
        properties: {
          caseId: { type: "string", maxLength: 500, pattern: "\\S" },
          actual: { type: "boolean" },
        },
        required: ["caseId", "actual"],
        additionalProperties: false,
      },
      minItems: 0,
      maxItems: 5000,
    },
  },
  required: ["version", "range", "skills", "observed"],
  additionalProperties: false,
};
function compute(d, { flag, point, file }) {
  byId(d.skills);
  present(d.observed, "caseId");
  const seen = new Map(d.observed.map((x) => [x.caseId, x.actual])),
    cases = [];
  let passed = 0,
    missing = 0;
  for (const s of d.skills) {
    const base = {
      skill: s.id,
      mana: s.mana,
      alive: true,
      silenced: false,
      elapsedMs: s.cooldownMs,
      distance: d.range,
    };
    const add = (name, patch, expected) => {
      const caseId = s.id + "." + name,
        actual = seen.get(caseId);
      seen.delete(caseId);
      if (actual === undefined) missing++;
      else if (actual !== expected)
        flag("FAILED", caseId, { expected, actual });
      else passed++;
      cases.push({
        caseId,
        input: { ...base, ...patch },
        expected,
        actual: actual ?? null,
      });
      point(
        caseId,
        actual === undefined ? 0 : actual === expected ? 1 : -1,
        actual === undefined
          ? "PENDING"
          : actual === expected
            ? "PASS"
            : "FAIL",
      );
    };
    add("ready", {}, true);
    add("dead", { alive: false }, false);
    add("silenced", { silenced: true }, false);
    if (s.mana > 0) add("mana_low", { mana: Math.max(0, s.mana - 1) }, false);
    if (s.cooldownMs > 0)
      add("cooldown", { elapsedMs: s.cooldownMs - 1 }, false);
    add("out_of_range", { distance: d.range + 1 }, false);
  }
  for (const key of seen.keys())
    flag("UNKNOWN_CASE", key, "Unused observation");
  if (missing) flag("PENDING", "observed", missing);
  file("cases.json", cases);
  file(
    "runner.cjs",
    '// node runner.cjs ./adapter.cjs > observations.json\nconst path=require("node:path")\nconst adapter=require(path.resolve(process.argv[2]))\n;(async()=>{\n const out=[]\n for(const c of require("./cases.json")){\n const actual=await adapter(c.input)\n if(typeof actual!=="boolean")throw Error("Adapter must return boolean")\n out.push({caseId:c.caseId,actual})\n }\n console.log(JSON.stringify(out,null,2))\n})().catch(e=>{console.error(e);process.exitCode=2})',
  );
  return { metrics: { cases: cases.length, passed, pending: missing } };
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
  const d = { version: 1, range: 400, skills, observed: [] };
  run(d);
  return d;
}
const api = { schema, run, compile, revise, fromForge };
if (typeof module !== "undefined") module.exports = api;
