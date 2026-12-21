const a = require("../core.cjs"),
  test = require("node:test"),
  assert = require("node:assert/strict");
for (let i = 12; i < 15; i++)
  test("PBR export " + i, async () => {
    const d = a.preset(i);
    const bytes = Buffer.from(await a.glb(d));
    const gltf = JSON.parse(
      bytes.toString("utf8", 20, 20 + bytes.readUInt32LE(12)),
    );
    assert(gltf.materials.every((m) => !m.extensions?.KHR_materials_unlit));
    assert(
      gltf.meshes.every((m) =>
        m.primitives.every((p) => p.attributes.NORMAL !== undefined),
      ),
    );
    const clip = a.bake(d);
    assert(
      clip.nodes.some(
        (n) => n.lit && n.emission.length === 3 && n.smoothness > 0,
      ),
    );
    if (
      require("fs").existsSync(__dirname + "/../node_modules/gltf-validator")
    ) {
      const report = await require("gltf-validator").validateBytes(
        new Uint8Array(bytes),
      );
      assert.deepEqual(
        report.issues.messages.filter((x) => x.severity <= 1).slice(0, 3),
        [],
      );
    }
  });
test("reject bad material and stage fields", () => {
  const d = a.preset();
  for (const patch of [{ finish: "bad" }, { roughness: 1.1 }, { glow: -1 }])
    assert.throws(() =>
      a.validate({ ...d, layers: [{ ...d.layers[0], ...patch }] }),
    );
  for (const patch of [
    { exposure: 0 },
    { sun: 190 },
    { vapor: 2 },
    { look: "fail" },
  ])
    assert.throws(() => a.validate({ ...d, ...patch }));
});
