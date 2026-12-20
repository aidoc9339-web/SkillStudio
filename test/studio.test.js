const test = require("node:test"),
  a = require("node:assert/strict"),
  api = require("../studio-core"),
  fs = require("node:fs");
const project = require("../examples/project.json"),
  catalog = project.inputs.SkillForgeAI;
test("registry", () => {
  a.equal(new Set(api.registry.map((x) => x.p)).size, api.registry.length);
  for (const { p } of api.registry) {
    a.ok(fs.existsSync("tools/" + p + "/index.html"));
    a.ok(fs.existsSync("tools/" + p + "/LICENSE"));
  }
});
test("route selected skill", () => {
  const d = api.derive(catalog, "arc");
  a.equal(d.inputs.SkillJudge.expectedHits, 3);
  a.equal(d.inputs.SkillJudge.draft, true);
  a.deepEqual(d.inputs.SkillJudge.hitsMs, []);
  a.ok(api.batch({ ...project, inputs: d.inputs }).rows.length >= 12);
});
test("empty trace needs evidence", () =>
  a.equal(
    api.check("SkillTrace", api.derive(catalog).inputs.SkillTrace).status,
    "review",
  ));
test("compare catalog", () =>
  a.equal(
    api.derive(catalog, "sol", catalog).inputs.SkillRegression.before.length,
    4,
  ));
test("invalid projects", () => {
  a.throws(() => api.validate({ ...project, inputs: { other: {} } }));
  a.throws(() => api.derive(catalog, "absent"));
});
test("guarded exports", () => {
  const r = require("node:child_process").spawnSync(process.execPath, [
    "cli.js",
    "build",
    "examples/project.json",
    "examples",
  ]);
  a.equal(r.status, 2);
});

test("3D selected skill and recipe validation", () => {
  const d = api.derive(catalog, "arc").inputs.SkillFlare3D;
  a.equal(d.name, catalog.skills.find((x) => x.id === "arc").name);
  a.ok(api.check("SkillFlare3D", d).nodes > 0);
  a.throws(() => api.check("SkillFlare3D", { ...d, layers: [] }));
});
