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
const schema = obj({
  version: { const: 1 },
  level: num(1, 10000),
  budget: num(0, 1000000000),
  owned: arr(idRule),
  nodes: arr(
    obj({
      id: idRule,
      name: nameRule,
      requires: arr(idRule),
      level: num(1, 10000),
      cost: num(0, 1e6),
    }),
    1,
  ),
});
function run(data) {
  const map = verify(data),
    owned = new Set(data.owned),
    done = new Map(),
    order = [],
    visiting = new Set();
  assert(
    unique(data.owned) && data.owned.every((id) => map.has(id)),
    "Invalid owned IDs",
  );
  function visit(id, path) {
    assert(map.has(id), "Unknown requirement " + id);
    assert(!visiting.has(id), "Cycle: " + [...path, id].join(" → "));
    if (done.has(id)) return done.get(id);
    const node = map.get(id),
      deps = new Set();
    assert(unique(node.requires), id + ": duplicate requirement");
    visiting.add(id);
    let tier = 0,
      level = node.level;
    for (const parent of node.requires) {
      const p = visit(parent, [...path, id]);
      for (const dep of p.deps) deps.add(dep);
      deps.add(parent);
      tier = Math.max(tier, p.tier + 1);
      level = Math.max(level, p.level);
    }
    visiting.delete(id);
    order.push(id);
    done.set(id, { tier, level, deps });
    return done.get(id);
  }
  for (const node of data.nodes) visit(node.id, []);
  for (const id of owned) {
    assert(
      [...done.get(id).deps].every((p) => owned.has(p)),
      id + ": owned without prerequisites",
    );
    assert(done.get(id).level <= data.level, id + ": owned above player level");
  }
  const nodes = order.map((id) => {
    const meta = done.get(id),
      node = map.get(id);
    const plan = [...meta.deps, id].filter((p) => !owned.has(p));
    const total = plan.reduce((sum, p) => sum + map.get(p).cost, 0);
    return {
      id,
      name: node.name,
      tier: meta.tier,
      level: meta.level,
      plan,
      total,
      shortfall: Math.max(0, total - data.budget),
      fusion: node.requires.length > 1,
      status: owned.has(id)
        ? "owned"
        : meta.level > data.level
          ? "level"
          : total > data.budget
            ? "budget"
            : plan.length === 1
              ? "ready"
              : "reachable",
    };
  });
  return {
    status: "valid",
    tiers: 1 + Math.max(...nodes.map((n) => n.tier)),
    nodes,
  };
}
function generate(input) {
  assert(
    Array.isArray(input?.skills) && input.skills.length,
    "Expected skills array",
  );
  assert(
    input.fusion === undefined || typeof input.fusion === "boolean",
    "fusion must be boolean",
  );
  const width = input.width ?? 2;
  assert(Number.isInteger(width) && width >= 1 && width <= 10, "Width 1..10");
  const nodes = input.skills.map(({ id, name }, i) => {
    const parent = Math.floor((i - 1) / width);
    const level = 1;
    const requires = i ? [input.skills[parent].id] : [];
    if (input.fusion === true && i === input.skills.length - 1 && i >= 3) {
      requires.splice(0, 1, input.skills[i - 2].id, input.skills[i - 1].id);
    }
    return { id, name, level, cost: level, requires };
  });
  const data = { version: 1, level: 1, budget: 1, owned: [], nodes };
  const result = run(data);
  for (const n of result.nodes) {
    const node = nodes.find((s) => s.id === n.id);
    node.level = node.cost = n.tier + 1;
  }
  return data;
}
function compile(data) {
  const report = run(data);
  return {
    "engine/tree.json": data,
    "review.json": report,
    "tree.mmd":
      "flowchart TD\n" +
      data.nodes
        .map(
          (n) =>
            "  n_" +
            n.id +
            '["' +
            n.name.replace(/[^\p{L}\p{N} _-]/gu, " ") +
            '"]' +
            "\n" +
            n.requires.map((p) => "  n_" + p + " --> n_" + n.id).join("\n"),
        )
        .join("\n"),
  };
}
const api = { schema, run, compile, revise, generate };
if (typeof module !== "undefined") module.exports = api;
