const esbuild = require("esbuild");
esbuild.buildSync({
  entryPoints: ["studio-core.js"],
  bundle: true,
  platform: "browser",
  format: "iife",
  globalName: "Studio",
  outfile: "studio.bundle.js",
  minify: true,
});
