const test = require("node:test"),
  assert = require("node:assert/strict"),
  api = require("../core.cjs");
test("all SF recipes and motion paths", () => {
  assert.equal(api.library.length, 3000);
  for (const row of api.library) {
    const d = api.byCode(row.code);
    assert.ok(d.layers[1].path);
    assert.ok(api.validate(d).nodes > 0);
  }
  assert.equal(api.search("SF3000").length, 1);
  assert.equal(api.search("SF2001")[0].genre, "summon");
  assert.throws(() => api.byCode("SF9999"));
});
test("all forms, meshes, paths and animated exports", async () => {
  for (const [i, [path]] of api.routes.entries()) {
    const d = api.byCode("SF" + (2001 + 10 * i + (i % 10)));
    d.layers[1].path = path;
    for (const n of api.bake(d).nodes) {
      assert(n.vertices.length > 0 && n.vertices.every(Number.isFinite));
      assert(n.keys.every(Number.isFinite));
    }
    if (i % 4 === 0) {
      const bytes = new Uint8Array(await api.glb(d));
      if (
        require("fs").existsSync(__dirname + "/../node_modules/gltf-validator")
      ) {
        const report = await require("gltf-validator").validateBytes(bytes);
        assert.equal(report.issues.numErrors, 0);
      }
    }
  }
});
