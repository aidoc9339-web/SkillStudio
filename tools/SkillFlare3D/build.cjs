const esbuild = require("esbuild");
for (const [key, out] of [
  ["node", "core.cjs"],
  ["web", "viewer.js"],
]) {
  esbuild.buildSync({
    entryPoints: ["src/" + key + ".mjs"],
    bundle: true,
    format: key === "web" ? "iife" : "cjs",
    platform: key === "web" ? "browser" : "node",
    target: "es2022",
    minify: true,
    legalComments: "eof",
    outfile: out,
  });
}
