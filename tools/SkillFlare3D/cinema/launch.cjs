const fs = require("node:fs"),
  path = require("node:path"),
  cp = require("node:child_process");
const api = require("../core.cjs");
function blender() {
  if (process.env.BLENDER_PATH) return process.env.BLENDER_PATH;
  if (process.platform === "win32") {
    const root = path.join(
      process.env.ProgramFiles || "C:/Program Files",
      "Blender Foundation",
    );
    if (fs.existsSync(root))
      for (const dir of fs.readdirSync(root).sort().reverse()) {
        const exe = path.join(root, dir, "blender.exe");
        if (fs.existsSync(exe)) return exe;
      }
    for (const drive of ["D", "C", "E"]) {
      const exe = drive + ":/blender/blender.exe";
      if (fs.existsSync(exe)) return exe;
    }
  }
  if (
    process.platform === "darwin" &&
    fs.existsSync("/Applications/Blender.app/Contents/MacOS/Blender")
  )
    return "/Applications/Blender.app/Contents/MacOS/Blender";
  return "blender";
}
function plan(input) {
  const wrapped = input?.format === "skillflare-film-1";
  const d = wrapped ? input.recipe : input?.inputs?.SkillFlare3D || input;
  api.validate(d);
  const settings = wrapped ? input.settings : {};
  const {
    width = 1920,
    samples = 64,
    grid = 80,
    fluid = "auto",
    ior = 1.31,
    time = 0.48,
    camera,
  } = settings;
  const finite = (x, min, max) => Number.isFinite(x) && x >= min && x <= max;
  if (
    ![960, 1920, 3840].includes(width) ||
    ![16, 32, 64, 96, 128, 256].includes(samples) ||
    ![48, 64, 80, 96, 128].includes(grid) ||
    !["auto", "fire", "mist", "off"].includes(fluid) ||
    !finite(ior, 1, 2) ||
    !finite(time, 0, 1)
  )
    throw Error("Invalid film settings");
  if (camera) {
    for (const v of [camera.eye, camera.target])
      if (
        !Array.isArray(v) ||
        v.length !== 3 ||
        !v.every((x) => finite(x, -10000, 10000))
      )
        throw Error("Invalid camera vector");
    if (!finite(camera.fov, 5, 120)) throw Error("Invalid field of view");
  }
  return {
    scene: {
      recipe: d,
      clip: api.bake(d),
      paths: d.cast ? api.events(d) : [],
      time,
      camera,
    },
    settings: { width, samples, grid, fluid, ior },
  };
}
function run(input, dest, extra = []) {
  const { scene, settings } = plan(input);
  const folder = path.resolve(dest);
  const args = Object.entries(settings).flatMap(([k, v]) => [
    "--" + k,
    String(v),
  ]);
  const flags = [
    "--width",
    "--samples",
    "--grid",
    "--fluid",
    "--ior",
    "--device",
    "--maps",
    "--frame",
    "--end",
  ];
  for (let i = 0; i < extra.length; i++) {
    if (["--blend", "--transparent"].includes(extra[i])) continue;
    if (!flags.includes(extra[i]) || !extra[++i] || extra[i].startsWith("--"))
      throw Error("Unknown option or missing value");
  }
  fs.mkdirSync(folder);
  fs.writeFileSync(path.join(folder, "scene.json"), JSON.stringify(scene), {
    flag: "wx",
  });
  const result = cp.spawnSync(
    blender(),
    [
      "--background",
      "--factory-startup",
      "--python-exit-code",
      "1",
      "-P",
      path.join(__dirname, "render.py"),
      "--",
      folder,
      ...args,
      ...extra,
    ],
    { stdio: "inherit", windowsHide: true, shell: false },
  );
  if (result.error)
    throw Error(
      "Cannot start Blender. Set BLENDER_PATH to the executable. " +
        result.error.message,
    );
  if (
    result.status !== 0 ||
    !fs.readdirSync(folder).some((x) => /^frame-\d+\.png$/.test(x))
  )
    throw Error("Blender did not complete. Check output above.");
  return { folder };
}
module.exports = { run, plan, blender };
