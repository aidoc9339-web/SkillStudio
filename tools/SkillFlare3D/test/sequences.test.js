const test = require("node:test"),
  assert = require("node:assert/strict"),
  api = require("../core.cjs");
test("all parent-child anchors at rotated headings", () => {
  for (const [mode] of api.signatures) {
    const d = api.cast({ mode, heading: 63 }),
      c = d.cast;
    const cues = api.events(d);
    for (const e of cues) {
      if (!e.parentShot) continue;
      const parent = cues[e.parentShot - 1];
      assert(e.launchSeconds >= parent.launchSeconds - 1e-8);
      assert(e.launchSeconds <= parent.endSeconds + 1e-8);
      if (mode === "cinderbeds") {
        assert(Math.abs(e.launchSeconds - parent.endSeconds) < 1e-8);
        continue;
      }
      const p = api.position(
        c,
        e.parentShot - 1,
        (e.launchSeconds - parent.launchSeconds) /
          (parent.endSeconds - parent.launchSeconds),
      );
      assert(
        Math.hypot(...p.map((x, i) => x - e.from[i])) < 1e-7,
        mode + " shot " + e.shot,
      );
    }
  }
});
test("each saved example reopens with a stable identity", () => {
  for (const [mode] of api.signatures) {
    const d = require("../examples/sequences/" + mode + ".json");
    assert.deepEqual(d, api.cast({ mode }));
    assert.throws(() => api.cast({ mode, shots: d.cast.shots + 1 }));
  }
});
