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
function verify(data) {
  check(data, schema);
  const entries = data.skills || data.nodes || [];
  assert(unique(entries.map((s) => s.id)), "Duplicate ID");
  assert(unique(entries.map((s) => s.name)), "Duplicate name");
  return new Map(entries.map((s) => [s.id, s]));
}
function revise(data, changes) {
  assert(
    Array.isArray(changes) && changes.length > 0 && changes.length <= 500,
    "Expected an array of edits",
  );
  const next = structuredClone(data),
    entries = verify(next);
  for (const c of changes) {
    assert(
      c &&
        typeof c === "object" &&
        Object.keys(c).sort().join() === "after,before,field,id",
      "Expected id, field, before, after",
    );
    const row = entries.get(c.id);
    assert(
      row &&
        typeof c.field === "string" &&
        c.field !== "id" &&
        Object.hasOwn(row, c.field),
      "Unknown ID or field",
    );
    assert(
      JSON.stringify(row[c.field]) === JSON.stringify(c.before),
      "Stale edit: " + c.id + "." + c.field,
    );
    row[c.field] = c.after;
  }
  run(next);
  return next;
}
const amount = num(0, 1e6, "number");
const schema = obj({
  version: { const: 1 },
  mana: amount,
  regenPerSec: amount,
  starters: arr(idRule, 1),
  skills: arr(
    obj({
      id: idRule,
      name: nameRule,
      cooldownMs: num(),
      stunMs: num(),
      cost: amount,
      gain: amount,
    }),
    1,
  ),
  links: arr(
    obj({ from: idRule, to: idRule, atMs: num(1), reset: { type: "boolean" } }),
    0,
    4000,
  ),
});
function run(data) {
  const map = verify(data),
    { skills, links } = data;
  const units = (x) => {
    const n = Math.round(x * 1000);
    assert(
      Math.abs(n / 1000 - x) < 1e-8,
      "Use at most three decimal places for resources",
    );
    return n;
  };
  const cap = units(data.mana),
    regen = units(data.regenPerSec);
  const index = new Map(skills.map((s, i) => [s.id, i])),
    edges = skills.map(() => []),
    blocked = new Set(),
    used = new Set();
  assert(
    unique(data.starters) && data.starters.every((n) => map.has(n)),
    "Invalid starter IDs",
  );
  assert(
    unique(links.map((l) => [l.from, l.to, l.atMs, l.reset].join())),
    "Duplicate link",
  );
  for (const s of skills) {
    units(s.cost);
    units(s.gain);
  }
  links.forEach((l, i) => {
    assert(map.has(l.from) && map.has(l.to), "Unknown link #" + i);
    edges[index.get(l.from)].push(i);
  });
  const seen = new Set(),
    active = new Map(),
    path = [],
    stack = [];
  const limit = Math.min(25000, Math.floor(1500000 / skills.length));
  let truncated = false,
    loop = null,
    attempts = 0,
    longest = [];
  function push(id, mana, cd, ms, via) {
    const i = index.get(id),
      skill = skills[i];
    mana = Math.min(cap, mana - units(skill.cost) + units(skill.gain));
    cd[i] = skill.cooldownMs;
    const key = [i, mana, ...cd].join();
    const step = { id, ms, via, mana: mana / 1000 };
    if (active.has(key)) {
      const start = active.get(key);
      loop = {
        prefix: path.slice(0, start),
        cycle: [...path.slice(start), step],
        periodMs: ms - path[start].ms,
      };
      return;
    }
    if (seen.has(key)) return;
    if (seen.size >= limit) {
      truncated = true;
      return;
    }
    seen.add(key);
    active.set(key, path.length);
    path.push(step);
    stack.push({ key, i, cd, mana, ms, next: 0 });
  }
  for (const id of data.starters) {
    if (units(map.get(id).cost) > cap) {
      blocked.add("starter " + id + ": mana");
      continue;
    }
    push(
      id,
      cap,
      skills.map(() => 0),
      0,
      null,
    );
    while (stack.length && !loop && !truncated) {
      const a = stack.at(-1);
      if (a.next === edges[a.i].length) {
        if (!longest.length) longest = path.slice();
        stack.pop();
        active.delete(a.key);
        path.pop();
        continue;
      }
      if (++attempts > 200000) {
        truncated = true;
        break;
      }
      const n = edges[a.i][a.next++],
        l = links[n],
        dt = l.atMs,
        target = map.get(l.to);
      if (dt >= skills[a.i].stunMs) {
        blocked.add("#" + n + ": stun expired");
        continue;
      }
      if (!l.reset && a.cd[index.get(l.to)] > dt) {
        blocked.add("#" + n + ": cooldown");
        continue;
      }
      const mana = Math.min(cap, a.mana + Math.floor((dt * regen) / 1000));
      if (mana < units(target.cost)) {
        blocked.add("#" + n + ": mana");
        continue;
      }
      used.add(n);
      push(
        l.to,
        mana,
        a.cd.map((v) => Math.max(0, v - dt)),
        a.ms + dt,
        n,
      );
    }
    if (loop || truncated) break;
  }
  return {
    status: loop ? "loop" : truncated ? "inconclusive" : "finite",
    states: seen.size,
    limit,
    loop,
    sample: loop ? [] : longest,
    blockedSamples: [...blocked],
    traversed: [...used],
  };
}
function compile(data) {
  return { "engine/combo.json": data, "review.json": run(data) };
}
const api = { schema, run, compile, revise };
if (typeof module !== "undefined") module.exports = api;
