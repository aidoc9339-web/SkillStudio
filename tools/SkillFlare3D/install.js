const fs = require("node:fs"),
  path = require("node:path");
if (!process.argv[2]) throw Error("node install.js <skills-parent>");
const folder = path.resolve(process.argv[2], "skillflare3d");
fs.mkdirSync(path.dirname(folder), { recursive: true });
fs.mkdirSync(folder);
for (const name of [
  "SKILL.md",
  "agents",
  "examples",
  "LICENSE",
  "cli.js",
  "core.cjs",
  "SKILLFLARE-LICENSE.txt",
  "THREE-LICENSE.txt",
]) {
  const source = path.join(
    __dirname,
    ["SKILL.md", "agents"].includes(name) ? "skills/skillflare3d" : "",
    name,
  );
  fs.cpSync(source, path.join(folder, name), {
    recursive: true,
    force: false,
    errorOnExist: true,
  });
}
console.log(folder);
