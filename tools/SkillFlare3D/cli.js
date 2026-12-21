#!/usr/bin/env node
"use strict";
const fs = require("node:fs"),
  path = require("node:path"),
  api = require("./core.cjs"),
  sample = require("./examples/input.json");
const parse = (p) =>
  JSON.parse(fs.readFileSync(p === "-" ? 0 : p, "utf8").replace(/^\uFEFF/, ""));
const print = (value) => console.log(JSON.stringify(value, null, 2));

function mcp() {
  const entry = (name, description, properties, required, call) => ({
    spec: {
      name: "skillflare3d_" + name,
      description,
      inputSchema: { type: "object", properties, required },
      annotations: { readOnlyHint: true },
    },
    call,
  });
  const tools = [
    entry("sequences", "68 multi-stage examples", {}, [], () => api.signatures),
    entry("patterns", "List modes, themes and limits", {}, [], () => ({
      moves: api.moves,
      themes: api.themes,
      limits: api.limits,
    })),
    entry(
      "cast",
      "Stage a combat effect",
      { options: { type: "object" } },
      ["options"],
      (a) => api.cast(a.options),
    ),
    entry(
      "paths",
      "Get shot trajectories and timestamps",
      { data: { type: "object" } },
      ["data"],
      (a) => {
        api.validate(a.data);
        return api.events(a.data);
      },
    ),
    entry(
      "catalog",
      "Search SF recipes (first 40)",
      { query: { type: "string" } },
      [],
      (a) => api.search(a.query).slice(0, 40),
    ),
    entry(
      "recipe",
      "Create a 3D recipe by SF code",
      { code: { type: "string" } },
      ["code"],
      (a) => api.byCode(a.code),
    ),
    entry("example", "Get an editable effect recipe", {}, [], () => sample),
    entry(
      "validate",
      "Validate an effect recipe",
      { data: { type: "object" } },
      ["data"],
      (a) => api.validate(a.data),
    ),
    entry(
      "sample",
      "Sample transforms at seconds",
      { data: { type: "object" }, time: { type: "number" } },
      ["data", "time"],
      (a) => api.sample(a.data, a.time),
    ),
    entry(
      "derive",
      "Map SkillForgeAI skill to recipe",
      { catalog: { type: "object" }, id: { type: "string" } },
      ["catalog", "id"],
      (a) => api.fromForge(a.catalog, a.id),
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
          serverInfo: { name: "skillflare3d", version: "1.6.0" },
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
  const [cmd, a, b] = process.argv.slice(2);
  if (cmd === "mcp") return mcp();
  if (cmd === "sequences") return print(api.signatures);
  if (cmd === "patterns")
    return print({ moves: api.moves, themes: api.themes, limits: api.limits });
  if (cmd === "cast")
    return print(
      api.cast(
        a?.endsWith(".json")
          ? parse(a)
          : { mode: a || "bolt", ...(b ? { theme: b } : {}) },
      ),
    );
  if (cmd === "paths") return print(api.events(parse(a)));
  if (cmd === "search") return print(api.search(a));
  if (cmd === "recipe") return print(api.byCode(a));
  if (cmd === "mix")
    return print(api.compose({ form: a, element: b, motion: process.argv[5] }));
  if (cmd === "preset") return print(api.preset(Number(a || 0)));
  const d = parse(a);
  if (cmd === "film")
    return print(
      require("./cinema/launch.cjs").run(d, b, process.argv.slice(5)),
    );
  if (cmd === "derive") return print(api.fromForge(d, b));
  if (cmd === "validate") return print(api.validate(d));
  if (cmd === "sample") return print(api.sample(d, Number(b)));
  if (cmd !== "build" || !b) throw Error("Use build <recipe> <new-folder>");
  const bytes = await api.glb(d),
    unity = api.bake(d);
  fs.mkdirSync(b);
  fs.writeFileSync(path.join(b, "effect.glb"), Buffer.from(bytes), {
    flag: "wx",
  });
  for (const [name, data] of Object.entries({
    "effect.json": d,
    "effect-unity.json": unity,
    "stats.json": api.validate(d),
    ...(d.cast ? { "paths.json": api.events(d) } : {}),
  }))
    fs.writeFileSync(path.join(b, name), JSON.stringify(data), { flag: "wx" });
  print(api.validate(d));
}
main().catch((e) => {
  console.error(e.message);
  process.exitCode = 1;
});
