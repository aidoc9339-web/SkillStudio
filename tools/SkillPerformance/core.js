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
    targetFps: { type: "number", minimum: 1, maximum: 1000 },
    particleLimit: { type: "number", minimum: 0, maximum: 1000000000 },
    drawLimit: { type: "number", minimum: 0, maximum: 1000000000 },
    frames: {
      type: "array",
      items: {
        type: "object",
        properties: {
          frame: { type: "integer", minimum: 0, maximum: 1000000000 },
          ms: { type: "number", minimum: 0.00001, maximum: 1000000000 },
          cpuMs: { type: "number", minimum: 0, maximum: 1000000000 },
          gpuMs: { type: "number", minimum: 0, maximum: 1000000000 },
          particles: { type: "integer", minimum: 0, maximum: 1000000000 },
          draws: { type: "integer", minimum: 0, maximum: 1000000000 },
          active: { type: "string", maxLength: 500 },
        },
        required: [
          "frame",
          "ms",
          "cpuMs",
          "gpuMs",
          "particles",
          "draws",
          "active",
        ],
        additionalProperties: false,
      },
      minItems: 1,
      maxItems: 100000,
    },
  },
  required: ["version", "targetFps", "particleLimit", "drawLimit", "frames"],
  additionalProperties: false,
};
function compute(d, { flag, point, file }) {
  const budget = 1000 / d.targetFps,
    sorted = d.frames.map((f) => f.ms).sort((a, b) => a - b);
  const quant = (p) => sorted[Math.ceil(p * sorted.length) - 1];
  let slow = 0,
    streak = 0,
    longest = 0,
    total = 0,
    last = -1;
  const by = new Map(),
    violations = [];
  for (const f of d.frames) {
    assert(f.frame > last, "Frame indices must strictly increase");
    if (f.frame !== last + 1) streak = 0;
    last = f.frame;
    total += f.ms;
    const over = f.ms > budget;
    if (over) slow++;
    streak = over ? streak + 1 : 0;
    longest = Math.max(streak, longest);
    const reasons = [];
    if (over) reasons.push("FRAME");
    if (f.draws > d.drawLimit) reasons.push("DRAWS");
    if (f.particles > d.particleLimit) reasons.push("PARTICLES");
    if (reasons.length)
      violations.push({
        frame: f.frame,
        reasons,
        ms: f.ms,
        cpuMs: f.cpuMs,
        gpuMs: f.gpuMs,
      });
    for (const id of new Set(
      f.active
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    )) {
      const row = by.get(id) || { id, frames: 0, slow: 0, total: 0 };
      row.frames++;
      row.total += f.ms;
      if (over) row.slow++;
      by.set(id, row);
    }
    point(
      "#" + f.frame,
      f.ms,
      f.active + " · " + (reasons.join(" / ") || "OK"),
    );
  }
  if (violations.length) flag("OVER_BUDGET", "frames", violations.length);
  const summary = [...by.values()].map((a) => ({
    id: a.id,
    frames: a.frames,
    meanMs: round(a.total / a.frames),
    slowPct: round((a.slow * 100) / a.frames),
  }));
  file("overruns.json", violations);
  file("by-effect.json", summary);
  return {
    metrics: {
      avgFPS: round((1000 * sorted.length) / total),
      p95ms: quant(0.95),
      slow,
    },
    p99ms: quant(0.99),
    budgetMs: budget,
    longest,
    summary,
  };
}
const api = { schema, run, compile, revise };
if (typeof module !== "undefined") module.exports = api;
