const test = require("node:test"),
  assert = require("node:assert/strict"),
  api = require("../core.cjs");
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-5, a + " vs " + b);
test("forward, aimed, fall and radial paths", () => {
  const first = (opts) => api.events(api.cast(opts))[0];
  near(first({ mode: "bolt", range: 9 }).to[2], -9);
  near(first({ mode: "bolt", heading: 90 }).to[0], 7);
  const fall = first({ mode: "meteor", altitude: 12 });
  near(fall.from[1], 12);
  near(fall.to[1], 0);
  for (const p of api.events(api.cast({ mode: "nova", range: 5 }))) {
    near(Math.hypot(p.from[0], p.from[2]), 0);
    near(Math.hypot(p.to[0], p.to[2]), 5);
  }
  const chain = api.events(api.cast({ mode: "chain" }));
  for (let i = 1; i < chain.length; i++) {
    near(chain[i - 1].endSeconds, chain[i].launchSeconds);
    chain[i].from.forEach((x, j) => near(x, chain[i - 1].to[j]));
  }
  assert.throws(() => api.cast({ mode: "chain", shots: 13 }));
  assert.throws(() => api.cast({ range: Infinity }));
  assert.throws(() => api.cast({ mode: "oops" }));
});
test("all cast combinations validate", () => {
  for (const [mode] of api.moves)
    for (const [theme] of api.themes) api.validate(api.cast({ mode, theme }));
});
for (const [mode] of api.moves)
  test("cast export " + mode, async () => {
    const d = api.cast({ mode }),
      path = api.events(d)[0];
    const head = d.layers.findIndex((l) => l.role === "head");
    const pose = api
      .sample(d, (path.launchSeconds + path.endSeconds) / 2)
      .find((n) => n.name.startsWith("L" + head + "_"));
    pose.xyz.forEach((x, j) => near(x, path.samples[16][j]));
    const clip = api.bake(d);
    for (const n of clip.nodes) assert(n.keys.every(Number.isFinite));
    const bytes = new Uint8Array(await api.glb(d));
    assert(bytes.length > 1024);
    if (
      require("fs").existsSync(__dirname + "/../node_modules/gltf-validator")
    ) {
      const result = await require("gltf-validator").validateBytes(bytes);
      assert.equal(result.issues.numErrors + result.issues.numWarnings, 0);
    }
  });
