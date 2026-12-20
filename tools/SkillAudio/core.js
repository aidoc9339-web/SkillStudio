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
    voiceLimit: { type: "integer", minimum: 1, maximum: 500 },
    ceilingDb: { type: "number", minimum: -80, maximum: 0 },
    cues: {
      type: "array",
      items: {
        type: "object",
        properties: {
          id: {
            type: "string",
            maxLength: 500,
            pattern: "^[A-Za-z_][a-zA-Z0-9_-]{0,63}$",
          },
          ms: { type: "integer", minimum: 0, maximum: 1000000000 },
          durationMs: { type: "integer", minimum: 1, maximum: 600000 },
          gainDb: { type: "number", minimum: -100, maximum: 30 },
          peakDb: { type: "number", minimum: -100, maximum: 12 },
          pan: { type: "number", minimum: -1, maximum: 1 },
        },
        required: ["id", "ms", "durationMs", "gainDb", "peakDb", "pan"],
        additionalProperties: false,
      },
      minItems: 1,
      maxItems: 1000,
    },
  },
  required: ["version", "voiceLimit", "ceilingDb", "cues"],
  additionalProperties: false,
};
function compute(d, { flag, point, file }) {
  byId(d.cues);
  assert(
    d.cues.every((c) => !/^(con|prn|aux|nul|com[0-9]|lpt[0-9])$/i.test(c.id)),
    "Reserved device name",
  );
  const deltas = [];
  for (const cue of d.cues) {
    const amp = 10 ** ((cue.peakDb + cue.gainDb) / 20);
    const L = amp * Math.min(1, 1 - cue.pan),
      R = amp * Math.min(1, 1 + cue.pan);
    deltas.push(
      { ms: cue.ms, L, R, id: cue.id, sign: 1 },
      { ms: cue.ms + cue.durationMs, L: -L, R: -R, id: cue.id, sign: -1 },
    );
  }
  deltas.sort((a, b) => a.ms - b.ms || a.sign - b.sign);
  let left = 0,
    right = 0,
    max = 0,
    voices = 0,
    overMs = 0;
  const live = new Set(),
    segments = [];
  for (let i = 0; i < deltas.length; i++) {
    const e = deltas[i];
    if (e.sign === 1) live.add(e.id);
    else live.delete(e.id);
    left += e.L;
    right += e.R;
    const end = deltas[i + 1]?.ms;
    if (!end || e.ms === end) continue;
    const peak = Math.max(0, left, right),
      db = peak > 1e-10 ? round(20 * Math.log10(peak)) : null;
    max = Math.max(max, peak);
    voices = Math.max(voices, live.size);
    if (live.size > d.voiceLimit) flag("VOICES", e.ms, live.size);
    if (db !== null && db > d.ceilingDb) {
      flag("HEADROOM", e.ms, db);
      overMs += end - e.ms;
    }
    segments.push({ ms: e.ms, end, active: [...live], peakBoundDb: db });
    point(e.ms + " ms", peak, (db ?? "−∞") + " dB · " + [...live].join(", "));
  }
  const peakDb = round(20 * Math.log10(max));
  file("segments.json", segments);
  return {
    metrics: { voices, peakDb, overMs },
    suggestedTrimDb: Math.min(0, round(d.ceilingDb - peakDb)),
  };
}
function decodeWav(buffer) {
  const v = new DataView(buffer),
    word = (p) => v.getUint16(p, true),
    uint = (p) => v.getUint32(p, true);
  const tag = (p) => String.fromCharCode(...new Uint8Array(buffer, p, 4));
  assert(tag(0) === "RIFF" && tag(8) === "WAVE", "Expected RIFF/WAVE");
  let rate, channels, start, length;
  for (let p = 12; p + 8 <= v.byteLength;) {
    const n = uint(p + 4);
    assert(p + 8 + n <= v.byteLength, "Truncated WAV");
    if (tag(p) === "fmt ") {
      assert(
        n >= 16 && word(p + 8) === 1 && word(p + 22) === 16,
        "Use signed PCM16 WAV",
      );
      channels = word(p + 10);
      rate = uint(p + 12);
    }
    if (tag(p) === "data") {
      start = p + 8;
      length = n;
    }
    p += 8 + n + (n % 2);
  }
  assert(
    rate >= 8000 &&
      rate <= 192000 &&
      (channels === 1 || channels === 2) &&
      length &&
      length % (2 * channels) === 0,
    "Invalid sample format",
  );
  return {
    rate,
    count: length / (channels * 2),
    read: (i, ch) =>
      v.getInt16(
        start + 2 * (i * channels + Math.min(ch, channels - 1)),
        true,
      ) / 32768,
  };
}
function mix(data, files) {
  check(data, schema);
  byId(data.cues);
  const clips = data.cues.map((c) => {
    assert(files.has(c.id), "Missing " + c.id + ".wav");
    return decodeWav(files.get(c.id));
  });
  const rate = clips[0].rate;
  assert(
    clips.every((c) => c.rate === rate),
    "Sample rates must match",
  );
  const count = Math.ceil(
    (Math.max(...data.cues.map((c) => c.ms + c.durationMs)) * rate) / 1000,
  );
  assert(count <= 12000000, "Mix exceeds 12M sample frames");
  const L = new Float32Array(count),
    R = new Float32Array(count);
  let reads = 0;
  for (const [i, c] of data.cues.entries()) {
    const start = Math.round((c.ms * rate) / 1000),
      clip = clips[i],
      length = Math.min(clip.count, Math.round((c.durationMs * rate) / 1000));
    reads += length;
    assert(reads <= 50000000, "Too many overlapping samples");
    const gain = 10 ** (c.gainDb / 20);
    for (let j = 0; j < length; j++) {
      L[start + j] += gain * clip.read(j, 0) * Math.min(1, 1 - c.pan);
      R[start + j] += gain * clip.read(j, 1) * Math.min(1, 1 + c.pan);
    }
  }
  let peak = 0,
    at = 0,
    over = 0,
    clipped = 0;
  for (let i = 0; i < count; i++) {
    const amp = Math.max(Math.abs(L[i]), Math.abs(R[i]));
    if (amp > peak) {
      peak = amp;
      at = i;
    }
    if (amp > 10 ** (data.ceilingDb / 20)) over++;
    if (amp >= 1) clipped++;
  }
  return {
    status: over ? "review" : "valid",
    rate,
    sampleFrames: count,
    peak,
    peakDb: peak ? round(20 * Math.log10(peak)) : null,
    peakMs: round((1000 * at) / rate),
    over,
    clipped,
  };
}
const api = { schema, run, compile, revise, mix };
if (typeof module !== "undefined") module.exports = api;
