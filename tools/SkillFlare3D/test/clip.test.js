const test = require("node:test"),
  assert = require("node:assert/strict"),
  api = require("../core.cjs");
for (let i = 0; i < 12; i++)
  test("Animated GLB and Unity keys " + i, async () => {
    const d = api.preset(i),
      stats = api.validate(d);
    const b = Buffer.from(await api.glb(d));
    assert.equal(b.toString("ascii", 0, 4), "glTF");
    const json = JSON.parse(b.toString("utf8", 20, 20 + b.readUInt32LE(12)));
    assert.equal(json.animations[0].channels.length, 3 * stats.nodes);
    assert.equal(json.animations[0].name, "Cast");
    if (
      require("fs").existsSync(__dirname + "/../node_modules/gltf-validator")
    ) {
      const result = await require("gltf-validator").validateBytes(
        new Uint8Array(b),
      );
      assert.equal(result.issues.numErrors + result.issues.numWarnings, 0);
    }
    const clip = api.bake(d);
    assert.equal(clip.nodes.length, stats.nodes);
    for (const n of clip.nodes) {
      assert.equal(n.keys.length, 10 * (stats.frames + 1));
      assert.equal(n.vertices.length % 9, 0);
      assert.equal(n.intensity.length, n.vertices.length);
      assert(n.keys.every(Number.isFinite));
    }
  });
test("time, limits and deterministic pose", () => {
  const d = api.preset(0);
  assert.deepEqual(api.sample(d, 0.2), api.sample(d, 0.2));
  assert.throws(() => api.sample(d, -1));
  for (const bad of [
    { duration: Infinity },
    { layers: [] },
    { fps: 90 },
    { layers: Array(17).fill(d.layers[0]) },
  ])
    assert.throws(() => api.validate({ ...d, ...bad }));
});
test("import by ID", () => {
  const d = api.fromForge(
    {
      skills: [
        {
          id: "fire",
          effect: "fire",
          name: "Sun",
          color: "#ff0000",
          endMs: 1200,
        },
      ],
    },
    "fire",
  );
  assert.equal(d.duration, 1.2);
  assert.equal(d.name, "Sun");
  assert.throws(() => api.fromForge({ skills: [] }, "missing"));
});
