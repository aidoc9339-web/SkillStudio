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
    width: { type: "integer", minimum: 1, maximum: 80 },
    height: { type: "integer", minimum: 1, maximum: 80 },
    startX: { type: "integer", minimum: 0, maximum: 1000000000 },
    startY: { type: "integer", minimum: 0, maximum: 1000000000 },
    stepMs: { type: "integer", minimum: 1, maximum: 10000 },
    speed: { type: "number", minimum: 0, maximum: 10000 },
    steps: { type: "integer", minimum: 1, maximum: 300 },
    radius: { type: "number", minimum: 0, maximum: 1000000000 },
    hazards: {
      type: "array",
      items: {
        type: "object",
        properties: {
          shape: { enum: ["circle", "cone", "beam", "projectile", "homing"] },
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
          size: { type: "number", minimum: 0, maximum: 1000000000 },
          angle: { type: "number", minimum: -360, maximum: 360 },
          spread: { type: "number", minimum: 0, maximum: 360 },
          warningMs: { type: "integer", minimum: 0, maximum: 1000000000 },
          startMs: { type: "integer", minimum: 0, maximum: 1000000000 },
          endMs: { type: "integer", minimum: 0, maximum: 1000000000 },
        },
        required: [
          "shape",
          "x",
          "y",
          "size",
          "angle",
          "spread",
          "warningMs",
          "startMs",
          "endMs",
        ],
        additionalProperties: false,
      },
      minItems: 0,
      maxItems: 500,
    },
  },
  required: [
    "version",
    "width",
    "height",
    "startX",
    "startY",
    "stepMs",
    "speed",
    "steps",
    "radius",
    "hazards",
  ],
  additionalProperties: false,
};
function compute(d, { flag, point, file }) {
  const { width: w, height: h, startX, startY, stepMs, speed, radius } = d;
  assert(startX < w && startY < h, "Start outside arena");
  assert(
    d.steps * w * h * d.hazards.length <= 6000000,
    "Reduce grid, attacks or steps",
  );
  for (const v of d.hazards) {
    assert(
      v.warningMs <= v.startMs && v.startMs < v.endMs,
      "Invalid warning or attack time",
    );
    if (v.startMs % stepMs || v.endMs % stepMs)
      flag("SUBSTEP", v.shape, "Align activity to grid or lower stepMs");
    if (v.endMs > d.steps * stepMs + stepMs)
      flag("TRUNCATED", v.shape, v.endMs);
  }
  function unsafe(x, y, ms) {
    return d.hazards.some((v) => {
      if (v.shape === "homing") return false;
      if (ms < v.startMs || ms >= v.endMs) return false;
      const theta = (v.angle * Math.PI) / 180,
        dx = x - v.x,
        dy = y - v.y;
      const u = dx * Math.cos(theta) + dy * Math.sin(theta),
        b = Math.abs(dy * Math.cos(theta) - dx * Math.sin(theta));
      if (v.shape === "circle") return Math.hypot(dx, dy) <= v.size + radius;
      if (v.shape === "beam")
        return (
          u >= -radius && u <= v.size + radius && b <= v.spread / 2 + radius
        );
      if (v.shape === "cone") {
        const angle = Math.atan2(b, u),
          distance = Math.hypot(dx, dy);
        return (
          distance <= v.size + radius &&
          (distance <= radius ||
            angle <= (v.spread * Math.PI) / 360 + Math.asin(radius / distance))
        );
      }
      return (
        Math.hypot(
          x - (v.x + (Math.cos(theta) * v.spread * (ms - v.startMs)) / 1000),
          y - (v.y + (Math.sin(theta) * v.spread * (ms - v.startMs)) / 1000),
        ) <=
        v.size + radius
      );
    });
  }
  const moves = [
    [0, 0],
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];
  const tracking = d.hazards.filter((v) => v.shape === "homing");
  assert(tracking.length <= 4, "At most four homing orbs");
  let transitions = 0;
  if (Math.abs(speed * stepMs - 1000) > 1e-6)
    flag("GRID_SPEED", "cells/step", (speed * stepMs) / 1000);
  let live = new Map([[startY * w + startX, null]]),
    frames = [],
    peak = 0,
    blocked = null;
  for (let step = 0; step <= d.steps; step++) {
    const next = new Map(),
      ms = step * stepMs,
      danger = [];
    for (let k = 0; k < w * h; k++)
      if (unsafe(k % w, Math.floor(k / w), ms)) danger.push(k);
    const bad = new Set(danger);
    for (const [key, parent] of live)
      for (const [dx, dy] of step &&
      Math.floor((step * speed * stepMs) / 1000) >
        Math.floor(((step - 1) * speed * stepMs) / 1000)
        ? moves
        : [[0, 0]]) {
        const k = parent ? parent.y * w + parent.x : key;
        assert(
          ++transitions <= 1000000,
          "Homing search limit: reduce horizon or grid",
        );
        const x = (k % w) + dx,
          y = Math.floor(k / w) + dy,
          id = y * w + x;
        if (x < 0 || x >= w || y < 0 || y >= h || bad.has(id)) continue;
        const orbs = tracking.map((v, i) => {
          if (ms < v.startMs || ms >= v.endMs) return null;
          const old = parent?.orbs[i] || { x: v.x, y: v.y },
            distance = Math.hypot(x - old.x, y - old.y);
          const factor = distance
            ? Math.min(
                1,
                (v.spread * Math.min(stepMs, ms - v.startMs)) / 1000 / distance,
              )
            : 0;
          return {
            x: round(old.x + factor * (x - old.x)),
            y: round(old.y + factor * (y - old.y)),
          };
        });
        if (
          orbs.some(
            (a, i) =>
              a && Math.hypot(a.x - x, a.y - y) <= tracking[i].size + radius,
          )
        )
          continue;
        const state = tracking.length ? id + ":" + JSON.stringify(orbs) : id;
        if (!next.has(state)) next.set(state, { x, y, ms, parent, orbs });
      }
    if (!next.size && blocked === null) {
      blocked = ms;
      flag("NO_ROUTE", ms, "No reachable safe cell");
    }
    peak = Math.max(peak, bad.size);
    frames.push({
      ms,
      danger,
      reachable: new Set([...next.values()].map((a) => a.y * w + a.x)).size,
    });
    point(ms + " ms", next.size, bad.size + " danger");
    live = next;
  }
  const route = [];
  for (let a = live.values().next().value; a; a = a.parent)
    route.unshift({ x: a.x, y: a.y, ms: a.ms, orbs: a.orbs });
  file("route.json", route);
  return {
    metrics: {
      route: route.length,
      blockedMs: blocked ?? "—",
      peakCells: peak,
    },
    route,
    frames,
  };
}
const api = { schema, run, compile, revise };
if (typeof module !== "undefined") module.exports = api;
