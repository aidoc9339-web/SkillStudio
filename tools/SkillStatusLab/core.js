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
    durationMs: { type: "integer", minimum: 1, maximum: 600000 },
    hp: { type: "number", minimum: 1, maximum: 1000000000 },
    enemyHp: { type: "number", minimum: 1, maximum: 1000000000 },
    definitions: {
      type: "array",
      items: {
        type: "object",
        properties: {
          id: {
            type: "string",
            maxLength: 500,
            pattern: "^[A-Za-z_][a-zA-Z0-9_-]{0,63}$",
          },
          kind: {
            enum: [
              "dot",
              "boost",
              "resist",
              "reflect",
              "immune",
              "stun",
              "silence",
            ],
          },
          power: { type: "number", minimum: 0, maximum: 1000000000 },
          durationMs: { type: "integer", minimum: 1, maximum: 600000 },
          tickMs: { type: "integer", minimum: 0, maximum: 1000000000 },
          cap: { type: "integer", minimum: 1, maximum: 10000 },
          policy: { enum: ["ignore", "stack", "refresh"] },
        },
        required: [
          "id",
          "kind",
          "power",
          "durationMs",
          "tickMs",
          "cap",
          "policy",
        ],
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
          action: { enum: ["apply", "cleanse", "attack", "heal"] },
          status: { type: "string", maxLength: 500 },
          target: { enum: ["A", "B"] },
          amount: { type: "number", minimum: 0, maximum: 1000000000 },
        },
        required: ["ms", "action", "status", "target", "amount"],
        additionalProperties: false,
      },
      minItems: 0,
      maxItems: 20000,
    },
  },
  required: ["version", "durationMs", "hp", "enemyHp", "definitions", "events"],
  additionalProperties: false,
};
function compute(d, { flag, point, file }) {
  const defs = byId(d.definitions),
    hp = { A: d.hp, B: d.enemyHp },
    live = { A: new Map(), B: new Map() },
    events = [...d.events].sort((a, b) => a.ms - b.ms);
  for (const e of events) {
    assert(e.ms < d.durationMs, "Event outside duration");
    if (!["attack", "heal"].includes(e.action))
      assert(defs.has(e.status), "Unknown status " + e.status);
  }
  for (const s of defs.values())
    if (s.kind === "dot") assert(s.tickMs >= 1, "DOT interval required");
  const effects = (who, k) =>
    [...live[who].values()].filter((a) => a.kind === k);
  const power = (who, k) =>
    effects(who, k).reduce((x, s) => x + s.power * s.stacks, 0);
  const other = (w) => (w === "A" ? "B" : "A");
  let now = 0,
    cursor = 0,
    count = 0,
    damage = 0;
  const log = [];
  let operations = 0;
  function hit(w, n, kind, reflected = false) {
    if (hp[w] <= 0) return;
    if (effects(w, "immune").length) n = 0;
    n = Math.max(0, round(n * (1 - Math.min(100, power(w, "resist")) / 100)));
    damage += Math.min(hp[w], n);
    hp[w] = round(Math.max(0, hp[w] - n));
    log.push({ ms: now, target: w, kind, amount: n, hp: hp[w] });
    point(now + " ms · " + w, n, kind + " / HP " + hp[w]);
    const pct = power(w, "reflect");
    if (n > 0 && pct > 0) {
      if (reflected) {
        flag("REFLECT_GUARD", now, "Reciprocal reflection suppressed");
        return;
      }
      hit(other(w), (n * pct) / 100, "reflection", true);
    }
  }
  while (now < d.durationMs) {
    assert(++count <= 30000, "Simulation step limit");
    for (const map of Object.values(live))
      for (const [id, a] of map) if (now >= a.end) map.delete(id);
    while (cursor < events.length && events[cursor].ms === now) {
      const e = events[cursor++],
        map = live[e.target],
        s = defs.get(e.status),
        old = map.get(e.status);
      if (e.action === "heal") {
        if (hp[e.target] > 0)
          hp[e.target] = Math.min(
            e.target === "A" ? d.hp : d.enemyHp,
            hp[e.target] + e.amount,
          );
      } else if (e.action === "attack") {
        const source = other(e.target);
        if (
          hp[source] <= 0 ||
          effects(source, "stun").length ||
          effects(source, "silence").length
        )
          flag("BLOCKED_ATTACK", now, source);
        else
          hit(
            e.target,
            e.amount * (1 + power(source, "boost") / 100),
            "attack",
          );
      } else if (e.action === "cleanse") map.delete(e.status);
      else if (
        ["stun", "silence", "dot"].includes(s.kind) &&
        effects(e.target, "immune").length
      )
        flag("STATUS_BLOCKED", now, s.id);
      else if (!(old && s.policy === "ignore")) {
        const stacks =
          old && s.policy === "stack" ? Math.min(s.cap, old.stacks + 1) : 1;
        map.set(s.id, {
          ...s,
          stacks,
          end: now + s.durationMs,
          next: old?.next ?? (s.kind === "dot" ? now + s.tickMs : Infinity),
        });
      }
    }
    let next = events[cursor]?.ms ?? d.durationMs;
    for (const w of ["A", "B"])
      for (const a of live[w].values()) {
        assert(++operations <= 2000000, "Reduce status workload");
        if (a.next === now) {
          hit(w, a.power * a.stacks, a.id);
          a.next += a.tickMs;
        }
        next = Math.min(next, a.next, a.end);
      }
    assert(next > now, "Invalid event interval");
    now = next;
  }
  file("damage-log.json", log);
  return { metrics: { hpA: hp.A, hpB: hp.B, damage: round(damage) }, hp };
}
const api = { schema, run, compile, revise };
if (typeof module !== "undefined") module.exports = api;
