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
    events: {
      type: "array",
      items: {
        type: "object",
        properties: {
          ms: { type: "integer", minimum: 0, maximum: 1000000000 },
          kind: { enum: ["cast", "spend", "hit", "cancel", "end"] },
          cast: { type: "string", maxLength: 500, pattern: "\\S" },
          skill: { type: "string", maxLength: 500, pattern: "\\S" },
          actor: { type: "string", maxLength: 500, pattern: "\\S" },
          target: { type: "string", maxLength: 500, pattern: "\\S" },
          token: { type: "string", maxLength: 500, pattern: "\\S" },
          value: { type: "number", minimum: 0, maximum: 1000000000 },
        },
        required: [
          "ms",
          "kind",
          "cast",
          "skill",
          "actor",
          "target",
          "token",
          "value",
        ],
        additionalProperties: false,
      },
      minItems: 0,
      maxItems: 20000,
    },
  },
  required: ["version", "skills", "events"],
  additionalProperties: false,
};
function compute(d, { flag, point, file }) {
  const defs = byId(d.skills),
    casts = new Map(),
    ready = new Map(),
    rows = [];
  if (!d.events.length) flag("NO_EVENTS", "input", "Provide recorded casts");
  let last = -1,
    damage = 0;
  for (const [i, e] of d.events.entries()) {
    const id = JSON.stringify([e.actor, e.cast]),
      key = JSON.stringify([e.actor, e.skill]);
    const skill = defs.get(e.skill);
    assert(skill, "Unknown skill " + e.skill);
    if (e.ms < last) flag("UNSORTED", i, e.ms);
    last = e.ms;
    let state = casts.get(id);
    if (e.kind === "cast") {
      if (state) {
        flag("DUPLICATE_CAST", i, e.cast);
        continue;
      }
      if (e.ms < (ready.get(key) || 0))
        flag("COOLDOWN", i, ready.get(key) - e.ms);
      ready.set(key, e.ms + skill.cooldownMs);
      state = {
        cast: e.cast,
        actor: e.actor,
        skill: e.skill,
        start: e.ms,
        spent: 0,
        seen: new Set(),
        counts: new Map(),
        damage: 0,
        closed: false,
      };
      casts.set(id, state);
    } else if (!state) {
      flag("ORPHAN", i, e.cast);
      continue;
    } else if (e.skill !== state.skill) {
      flag("SKILL_CHANGED", i, e.cast);
      continue;
    } else if (state.closed) {
      flag("AFTER_CLOSE", i, e.kind);
      continue;
    } else if (e.kind === "spend") {
      state.spent += e.value;
      if (state.spent > skill.mana + 1e-6) flag("OVERSPEND", i, state.spent);
    } else if (e.kind === "hit") {
      const token = JSON.stringify([e.target, e.token]);
      if (state.seen.has(token))
        flag("DUPLICATE_HIT", i, e.target + " / " + e.token);
      state.seen.add(token);
      const count = 1 + (state.counts.get(e.target) || 0);
      state.counts.set(e.target, count);
      if (count > skill.hits) flag("HIT_LIMIT", i, count);
      state.damage += e.value;
      damage += e.value;
    } else state.closed = e.kind;
    rows.push({
      index: i,
      ms: e.ms,
      kind: e.kind,
      cast: e.cast,
      elapsed: e.ms - state.start,
    });
    point(e.ms + " ms · " + e.kind, e.ms, e.skill + " / " + e.cast);
  }
  const totals = [];
  for (const a of casts.values()) {
    if (!a.closed) flag("UNCLOSED", a.cast, a.skill);
    if (
      a.closed !== "cancel" &&
      Math.abs(a.spent - defs.get(a.skill).mana) > 1e-6
    )
      flag("COST", a.cast, a.spent);
    totals.push({
      actor: a.actor,
      cast: a.cast,
      skill: a.skill,
      spent: a.spent,
      damage: a.damage,
      closed: a.closed,
    });
  }
  file("casts.json", totals);
  return {
    metrics: { casts: casts.size, damage, events: d.events.length },
    rows,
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
  const d = { version: 1, skills, events: [] };
  run(d);
  return d;
}
const api = { schema, run, compile, revise, fromForge };
if (typeof module !== "undefined") module.exports = api;
