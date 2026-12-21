const test = require("node:test"),
  assert = require("node:assert/strict");
const api = require("../core.cjs"),
  { plan } = require("../cinema/launch.cjs");
test("portable film input, studio and raw recipe", () => {
  const recipe = api.preset(12);
  for (const job of [
    recipe,
    { inputs: { SkillFlare3D: recipe } },
    {
      format: "skillflare-film-1",
      recipe,
      settings: { time: 0.32, width: 3840, ior: 1.33 },
    },
  ]) {
    const { scene, settings } = plan(job);
    assert.equal(scene.clip.nodes.length, api.validate(recipe).nodes);
    assert(scene.clip.nodes.some((n) => n.finish === "ice"));
    if (job.format) {
      assert.equal(settings.ior, 1.33);
      assert.equal(scene.time, 0.32);
    }
  }
});
test("moving source and bounded render settings", () => {
  const recipe = api.cast({ mode: "driftglass" });
  assert.equal(plan(recipe).scene.paths.length, 17);
  for (const settings of [
    { time: 3 },
    { ior: 0 },
    { width: 90000 },
    { fluid: "untrusted" },
    { samples: 0 },
    { camera: { eye: [1, 2], target: [1, 1, 1], fov: 45 } },
  ]) {
    assert.throws(() =>
      plan({ format: "skillflare-film-1", recipe, settings }),
    );
  }
});
