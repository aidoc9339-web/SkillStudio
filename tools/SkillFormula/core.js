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
    expression: { type: "string", maxLength: 500, pattern: "\\S" },
    axis: { type: "string", maxLength: 500, pattern: "\\S" },
    start: { type: "number", minimum: -1000000000, maximum: 1000000000 },
    end: { type: "number", minimum: -1000000000, maximum: 1000000000 },
    step: { type: "number", minimum: 1e-7, maximum: 1000000000 },
    expected: { enum: ["increasing", "decreasing", "any"] },
    maxJump: { type: "number", minimum: 0, maximum: 1000000000 },
    variables: {
      type: "array",
      items: {
        type: "object",
        properties: {
          name: {
            type: "string",
            maxLength: 500,
            pattern: "^[A-Za-z_][a-zA-Z0-9_-]{0,63}$",
          },
          value: { type: "number", minimum: -1000000000, maximum: 1000000000 },
        },
        required: ["name", "value"],
        additionalProperties: false,
      },
      minItems: 1,
      maxItems: 500,
    },
  },
  required: [
    "version",
    "expression",
    "axis",
    "start",
    "end",
    "step",
    "expected",
    "maxJump",
    "variables",
  ],
  additionalProperties: false,
};
function parseFormula(source) {
  const tokens =
    source.match(/(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?|[A-Za-z_]\w*|\S/g) || [];
  assert(tokens.length && tokens.length <= 200, "Use 1..200 tokens");
  let i = 0;
  const ops = {
    "+": [1, (a, b) => a + b],
    "-": [1, (a, b) => a - b],
    "*": [2, (a, b) => a * b],
    "/": [2, (a, b) => a / b],
    "%": [2, (a, b) => a % b],
    "^": [4, (a, b) => a ** b],
  };
  const fns = {
    min: [2, Math.min],
    max: [2, Math.max],
    abs: [1, Math.abs],
    floor: [1, Math.floor],
    ceil: [1, Math.ceil],
    sqrt: [1, Math.sqrt],
    round: [1, Math.round],
    clamp: [3, (v, a, b) => Math.min(b, Math.max(a, v))],
  };
  const safe = (v) => {
    assert(Number.isFinite(v), "Non-finite result");
    return v;
  };
  function expect(t) {
    assert(tokens[i++] === t, "Expected " + t + " at token " + i);
  }
  function expr(min = 0) {
    const t = tokens[i++];
    let fn;
    if (t === "(") {
      fn = expr();
      expect(")");
    } else if (t === "-" || t === "+") {
      const right = expr(3);
      fn = (v) => (t === "-" ? -right(v) : right(v));
    } else if (Number.isFinite(Number(t))) {
      fn = () => Number(t);
    } else if (t && /^[A-Za-z_]\w*$/.test(t)) {
      if (tokens[i] === "(") {
        assert(Object.hasOwn(fns, t), "Unknown function " + t);
        i++;
        const [arity, op] = fns[t],
          args = [expr()];
        while (tokens[i] === ",") {
          i++;
          args.push(expr());
        }
        expect(")");
        assert(args.length === arity, "Arity of " + t);
        fn = (v) => safe(op(...args.map((a) => a(v))));
      } else fn = (v) => safe(v.get(t));
    } else throw Error("Unexpected token " + String(t));
    while (Object.hasOwn(ops, tokens[i]) && ops[tokens[i]][0] >= min) {
      const key = tokens[i++],
        [priority, op] = ops[key],
        left = fn,
        right = expr(priority + (key === "^" ? 0 : 1));
      fn = (v) => safe(op(left(v), right(v)));
    }
    return fn;
  }
  const evalAt = expr();
  assert(i === tokens.length, "Unexpected trailing token");
  return evalAt;
}
function compute(d, { flag, point, file }) {
  present(d.variables, "name");
  const vars = new Map(d.variables.map((v) => [v.name, v.value]));
  assert(vars.has(d.axis) && d.start <= d.end, "Invalid sweep axis or bounds");
  assert(
    d.variables.every((v) => /^[A-Za-z_]\w*$/.test(v.name)),
    "Invalid variable name",
  );
  const fn = parseFormula(d.expression),
    count = Math.floor((d.end - d.start) / d.step + 1e-10) + 1;
  assert(count <= 10001, "Max 10001 samples");
  let prev = null,
    low = null,
    high = null,
    current = null;
  try {
    current = fn(vars);
  } catch {
    flag("INVALID_BASE", d.axis, vars.get(d.axis));
  }
  const rows = [];
  for (let i = 0; i < count; i++) {
    const x = d.start + i * d.step;
    vars.set(d.axis, x);
    let y;
    try {
      y = fn(vars);
      assert(Math.abs(y) <= 1e15, "Magnitude exceeds 1e15");
    } catch (e) {
      flag("DOMAIN", x, e.message);
      rows.push({ x, y: null });
      prev = null;
      continue;
    }
    if (y < 0) flag("NEGATIVE", x, y);
    const delta = prev === null ? 0 : y - prev;
    if (
      (d.expected === "increasing" && delta < 0) ||
      (d.expected === "decreasing" && delta > 0)
    )
      flag("REVERSAL", x, delta);
    if (Math.abs(delta) > d.maxJump) flag("JUMP", x, delta);
    low = low === null ? y : Math.min(low, y);
    high = high === null ? y : Math.max(high, y);
    rows.push({ x, y, delta });
    point(d.axis + " " + round(x), y, "Δ " + round(delta));
    prev = y;
  }
  file("sweep.json", rows);
  return {
    metrics: { current: current ?? "—", min: low ?? "—", max: high ?? "—" },
  };
}
const api = { schema, run, compile, revise };
if (typeof module !== "undefined") module.exports = api;
