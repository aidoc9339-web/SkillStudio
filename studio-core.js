"use strict";
const registry = require("./registry.json");
require("./tools/SkillFlare/engine");
const tools = {
  SkillFlare3D: require("./tools/SkillFlare3D/core.cjs"),
  SkillJudge: require("./tools/SkillJudge/judge"),
  SkillBalanceLab: require("./tools/SkillBalanceLab/balance"),
  SkillForgeAI: require("./tools/SkillForgeAI/core"),
  SkillCombo: require("./tools/SkillCombo/core"),
  SkillEvolution: require("./tools/SkillEvolution/core"),
  SkillReadability: require("./tools/SkillReadability/core"),
  SkillTrace: require("./tools/SkillTrace/core"),
  SkillStatusLab: require("./tools/SkillStatusLab/core"),
  SkillTest: require("./tools/SkillTest/core"),
  SkillTooltipAI: require("./tools/SkillTooltipAI/core"),
  SkillTimeline: require("./tools/SkillTimeline/core"),
  SkillSynergy: require("./tools/SkillSynergy/core"),
  SkillBossLab: require("./tools/SkillBossLab/core"),
  SkillPerformance: require("./tools/SkillPerformance/core"),
  SkillFormula: require("./tools/SkillFormula/core"),
  SkillMigration: require("./tools/SkillMigration/core"),
  SkillAudio: require("./tools/SkillAudio/core"),
  SkillRegression: require("./tools/SkillRegression/core"),
};
const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const ids = registry.map((t) => t.p);
function check(id, d) {
  if (!ids.includes(id)) throw Error("Unknown tool " + id);
  if (!d || typeof d !== "object" || Array.isArray(d))
    throw Error("Expected an input object");
  if (id === "SkillFlare3D")
    return { status: "recipe", ...tools[id].validate(d) };
  if (id === "SkillFlare") {
    if (!d.id && !d.layers) throw Error("Missing effect");
    return { status: "recipe", recipe: globalThis.Flare.recipe(d) };
  }
  if (id === "SkillJudge") return tools[id].judge(d);
  if (id === "SkillBalanceLab") {
    const r = tools[id].analyze(d);
    const flags = r.scenarios.reduce(
      (n, s) => n + s.rows.filter((x) => x.flags.length).length,
      0,
    );
    return { status: flags ? "review" : "valid", flags, ...r };
  }
  return tools[id].run(d);
}
function validate(project) {
  if (
    project?.version !== 1 ||
    typeof project.name !== "string" ||
    !project.name.trim() ||
    !project.inputs ||
    Array.isArray(project.inputs) ||
    typeof project.inputs !== "object"
  )
    throw Error("Expected SkillStudio project v1");
  for (const [p, d] of Object.entries(project.inputs))
    try {
      check(p, d);
    } catch (e) {
      throw Error(p + " · " + e.message);
    }
  return project;
}
function batch(project) {
  validate(project);
  const rows = Object.entries(project.inputs).map(([p, d]) => {
    const r = check(p, d);
    return {
      tool: p,
      status: r.status,
      count:
        r.flags ?? r.issues?.length ?? r.warnings?.length ?? (r.loop ? 1 : 0),
      metrics: r.metrics || null,
    };
  });
  return {
    name: project.name,
    rows,
    review: rows.filter((r) =>
      ["review", "failed", "loop", "inconclusive", "needs_image"].includes(
        r.status,
      ),
    ).length,
    unassigned: ids.filter((k) => !own(project.inputs, k)),
  };
}
function derive(catalog, skillId, previous) {
  const out = tools.SkillForgeAI.compile(catalog);
  const id = skillId || catalog.skills[0].id;
  if (!catalog.skills.some((s) => s.id === id)) throw Error("Unknown skill ID");
  const inputs = {
    SkillForgeAI: catalog,
    SkillFlare: out["flare/" + id + ".json"],
    SkillJudge: out["judge/" + id + ".json"],
    SkillBalanceLab: out["balance/lab.json"],
    SkillCombo: out["combo/links.json"],
    SkillEvolution: out["evolution/tree.json"],
  };
  const skipped = [];
  for (const [k, t] of Object.entries(tools)) {
    if (!t.fromForge) continue;
    try {
      if (k === "SkillRegression") {
        if (!previous) continue;
        inputs[k] = t.fromForge(previous, catalog);
      } else if (k === "SkillFlare3D") inputs[k] = t.fromForge(catalog, id);
      else inputs[k] = t.fromForge(catalog);
    } catch (e) {
      skipped.push({ tool: k, error: e.message });
    }
  }
  return { inputs, skipped, assumptions: out["review.json"].assumptions };
}
function compile(id, d) {
  const report = check(id, d);
  if (id === "SkillReadability" || !tools[id]?.compile)
    return { "review.json": report };
  return tools[id].compile(d);
}
module.exports = { registry, validate, batch, check, derive, compile };
