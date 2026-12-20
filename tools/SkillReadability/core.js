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
const pct = num(0, 100, "number");
const schema = obj({
  version: { const: 1 },
  mode: { enum: ["overlay", "difference"] },
  columns: num(1, 500),
  rows: num(1, 500),
  frames: num(1, 4096),
  threshold: num(1, 255),
  screenLimit: pct,
  focusLimit: pct,
  focus: obj({ x: pct, y: pct, w: pct, h: pct }),
});
function synthetic() {
  const width = 640,
    height = 360,
    data = new Uint8ClampedArray(width * height * 4);
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const r = Math.hypot(x - 355, y - 178),
        a = Math.atan2(y - 178, x - 355);
      const f = Math.max(0, 1 - r / 190),
        v = Math.max(0, 1 - Math.abs(r - 100 - 10 * Math.sin(a * 7)) / 22);
      const p = (y * width + x) * 4;
      data.set(
        [
          255,
          120 + 100 * v,
          70 + 100 * v,
          Math.min(
            255,
            255 * (f ** 1.4 + v + 0.5 * f * Math.cos(12 * a + r * 0.04) ** 6),
          ),
        ],
        p,
      );
    }
  return { width, height, data };
}
function run(data, image, clean) {
  verify(data);
  const { focus, columns, rows, frames, mode } = data;
  assert(
    focus.w > 0 &&
      focus.h > 0 &&
      focus.x + focus.w <= 100 &&
      focus.y + focus.h <= 100,
    "Invalid focus rectangle",
  );
  assert(frames <= columns * rows, "Frames exceed sheet capacity");
  if (!image) return { status: "needs_image" };
  assert(
    image.width % columns === 0 && image.height % rows === 0,
    "Sheet does not divide evenly",
  );
  const width = image.width / columns,
    height = image.height / rows;
  const diff = mode === "difference";
  if (diff)
    assert(
      clean && image.width === clean.width && image.height === clean.height,
      "Supply a matching clean PNG",
    );
  const x0 = Math.floor((width * focus.x) / 100),
    x1 = Math.ceil((width * (focus.x + focus.w)) / 100),
    y0 = Math.floor((height * focus.y) / 100),
    y1 = Math.ceil((height * (focus.y + focus.h)) / 100);
  const list = [];
  let allOpaque = true,
    streak = 0,
    longest = 0;
  for (let i = 0; i < frames; i++) {
    const left = (i % columns) * width,
      top = Math.floor(i / columns) * height;
    let screen = 0,
      inside = 0,
      weight = 0;
    for (let y = 0; y < height; y++)
      for (let x = 0; x < width; x++) {
        const p = ((top + y) * image.width + left + x) * 4,
          a = image.data,
          b = clean?.data;
        if (a[p + 3] < 255) allOpaque = false;
        if (diff && (a[p + 3] !== 255 || b[p + 3] !== 255))
          throw Error("Difference mode requires opaque screenshot pairs");
        const score = diff
          ? Math.max(
              Math.abs(a[p] - b[p]),
              Math.abs(a[p + 1] - b[p + 1]),
              Math.abs(a[p + 2] - b[p + 2]),
            )
          : a[p + 3];
        weight += score;
        if (score >= data.threshold) {
          screen++;
          if (x >= x0 && x < x1 && y >= y0 && y < y1) inside++;
        }
      }
    const screenPct = (100 * screen) / (width * height),
      focusPct = (100 * inside) / ((x1 - x0) * (y1 - y0));
    const over = screenPct > data.screenLimit || focusPct > data.focusLimit;
    streak = over ? streak + 1 : 0;
    longest = Math.max(longest, streak);
    list.push({
      frame: i + 1,
      screenPct,
      focusPct,
      meanSignal: weight / (width * height),
      over,
    });
  }
  const worst = (key) => list.reduce((a, b) => (a[key] >= b[key] ? a : b));
  const warnings =
    allOpaque && !diff
      ? ["Fully opaque input. Use difference mode for screenshots."]
      : [];
  return {
    status: longest || warnings.length ? "review" : "within_limits",
    mode,
    width,
    height,
    warnings,
    peakScreen: worst("screenPct"),
    peakFocus: worst("focusPct"),
    longestRun: longest,
    frames: list,
  };
}
function compile(data, image, clean) {
  const review = run(data, image, clean);
  assert(review.frames, "PNG required");
  return {
    "engine/visibility.json": data,
    "review.json": review,
    "frames.csv":
      "frame,screenPct,focusPct,meanSignal,over\n" +
      review.frames.map((f) => Object.values(f).join(",")).join("\n"),
  };
}
const api = { schema, run, compile, revise, synthetic };
if (typeof module !== "undefined") module.exports = api;
