#!/usr/bin/env node
"use strict";
const fs = require("node:fs"),
  path = require("node:path"),
  api = require("./studio-core"),
  sample = require("./examples/project.json");
const parse = (p) =>
  JSON.parse(fs.readFileSync(p === "-" ? 0 : p, "utf8").replace(/^\uFEFF/, ""));
const print = (value) => console.log(JSON.stringify(value, null, 2));

function exportFiles(files, folder) {
  fs.mkdirSync(folder);
  for (const [key, value] of Object.entries(files)) {
    const p = path.join(folder, key);
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(
      p,
      Buffer.isBuffer(value) || typeof value === "string"
        ? value
        : JSON.stringify(value, null, 2) + "\n",
      { flag: "wx" },
    );
  }
  return { folder, files: Object.keys(files) };
}
function mcp() {
  const entry = (name, description, properties, required, call) => ({
    spec: {
      name: "skillstudio_" + name,
      description,
      inputSchema: { type: "object", properties, required },
      annotations: { readOnlyHint: true },
    },
    call,
  });
  const tools = [
    entry("list", "Available editors and demo project", {}, [], () => ({
      registry: api.registry,
      sample,
    })),
    entry(
      "derive",
      "Create tool-specific drafts from Forge",
      {
        catalog: { type: "object" },
        id: { type: "string" },
        previous: { type: "object" },
      },
      ["catalog"],
      (a) => api.derive(a.catalog, a.id, a.previous),
    ),
    entry(
      "batch",
      "Check included project inputs",
      { project: { type: "object" } },
      ["project"],
      (a) => api.batch(a.project),
    ),
    entry(
      "run",
      "Run a single tool on JSON",
      { tool: { type: "string" }, data: { type: "object" } },
      ["tool", "data"],
      (a) => api.check(a.tool, a.data),
    ),
    entry(
      "compile",
      "Build in-memory outputs",
      { tool: { type: "string" }, data: { type: "object" } },
      ["tool", "data"],
      (a) => api.compile(a.tool, a.data),
    ),
  ];
  const send = (x) => console.log(JSON.stringify({ jsonrpc: "2.0", ...x }));
  require("node:readline")
    .createInterface({ input: process.stdin })
    .on("line", (line) => {
      let msg;
      try {
        msg = JSON.parse(line);
      } catch {
        return send({
          id: null,
          error: { code: -32700, message: "Parse error" },
        });
      }
      const { id, method, params } = msg || {};
      if (id === undefined) return;
      const reply = (result) => send({ id, result });
      if (method === "initialize")
        return reply({
          protocolVersion: [
            "2024-11-05",
            "2025-03-26",
            "2025-06-18",
            "2025-11-25",
          ].includes(params?.protocolVersion)
            ? params.protocolVersion
            : "2025-11-25",
          capabilities: { tools: {} },
          serverInfo: { name: "skillstudio", version: "1.6.0" },
        });
      if (method === "ping") return reply({});
      if (method === "tools/list")
        return reply({ tools: tools.map((t) => t.spec) });
      const tool = tools.find((t) => t.spec.name === params?.name);
      if (method === "tools/call" && tool) {
        try {
          return reply({
            content: [
              {
                type: "text",
                text: JSON.stringify(tool.call(params.arguments || {})),
              },
            ],
          });
        } catch (err) {
          return reply({
            isError: true,
            content: [{ type: "text", text: err.message }],
          });
        }
      }
      send({ id, error: { code: -32601, message: "Unknown method or tool" } });
    });
}
async function main() {
  const [cmd, a, b, c] = process.argv.slice(2);
  try {
    if (cmd === "mcp") mcp();
    else if (cmd === "film")
      print(
        require("./tools/SkillFlare3D/cinema/launch.cjs").run(
          parse(a),
          b,
          process.argv.slice(5),
        ),
      );
    else if (cmd === "list") print(api.registry);
    else if (cmd === "derive") {
      const data = parse(a),
        catalog = data.inputs?.SkillForgeAI || data;
      const { inputs, skipped, assumptions } = api.derive(
        catalog,
        b,
        c ? parse(c) : undefined,
      );
      print({ version: 1, name: "Derived", inputs, skipped, assumptions });
    } else if (cmd === "run") print(api.check(a, parse(b)));
    else if (cmd === "batch") {
      const r = api.batch(parse(a));
      print(r);
      if (b === "--strict" && r.review) process.exitCode = 1;
    } else if (cmd === "build") {
      const project = api.validate(parse(a)),
        files = { "project.json": project, "report.json": api.batch(project) };
      for (const [p, d] of Object.entries(project.inputs))
        for (const [f, value] of Object.entries(api.compile(p, d)))
          files[p + "/" + f] = value;
      if (project.inputs.SkillFlare3D) {
        const api3 = require("./tools/SkillFlare3D/core.cjs"),
          recipe = project.inputs.SkillFlare3D;
        files["SkillFlare3D/effect.glb"] = Buffer.from(await api3.glb(recipe));
        files["SkillFlare3D/effect-unity.json"] = api3.bake(recipe);
        files["SkillFlare3D/effect.json"] = recipe;
        if (recipe.cast) files["SkillFlare3D/paths.json"] = api3.events(recipe);
      }
      print(exportFiles(files, b));
    } else {
      console.log(
        "list | derive catalog [id] [baseline] | batch project [--strict] | run Tool input | build project new-folder | mcp",
      );
      if (cmd !== "--help") process.exitCode = 2;
    }
  } catch (e) {
    print({ error: e.message });
    process.exitCode = 2;
  }
}
main();
