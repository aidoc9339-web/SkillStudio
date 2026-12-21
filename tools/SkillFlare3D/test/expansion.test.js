const test = require("node:test"),
  assert = require("node:assert/strict"),
  a = require("../core.cjs");
test("100 stable ids and 54 distinct trajectory sets across nine schools", () => {
  assert.equal(new Set(a.moves.map((m) => m[0])).size, 100);
  assert.equal(a.schools.length, 9);
  for (const [id] of a.schools)
    assert.equal(
      a.additions.filter(([mode]) => a.family(mode)[0] === id).length,
      6,
    );
  const paths = new Set();
  for (const [mode, , , count] of a.additions) {
    const d = a.cast({ mode }),
      events = a.events(d);
    assert.equal(events.length, count, mode);
    paths.add(JSON.stringify(events.map((e) => e.samples)));
    for (const e of events) {
      assert.ok(
        e.launchSeconds >= 0 &&
          e.endSeconds > e.launchSeconds &&
          e.endSeconds <= d.duration + 1e-6,
        mode,
      );
      assert.ok(
        e.samples.every((p) => p.length === 3 && p.every(Number.isFinite)),
        mode,
      );
      if (e.parentShot != null) {
        const source = events.find((x) => x.shot === e.parentShot);
        const t =
          (e.launchSeconds - source.launchSeconds) /
          (source.endSeconds - source.launchSeconds);
        assert.ok(t >= 0 && t <= 1 + 1e-6, mode);
        const samples = source.samples,
          index = Math.min(1, t) * (samples.length - 1),
          i = Math.floor(index),
          f = index - i;
        const atLaunch = samples[i].map(
          (x, k) => x * (1 - f) + samples[Math.ceil(index)][k] * f,
        );
        assert.ok(
          atLaunch.every((x, i) => Math.abs(x - e.from[i]) < 0.01),
          mode,
        );
      }
    }
  }
  assert.equal(paths.size, 54);
});
