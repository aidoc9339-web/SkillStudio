---
name: skillflare3d
description: Create, revise and validate procedural animated 3D combat effects, spell meshes, Unity clips and GLB files from effect recipes or SkillForgeAI data. Use for 3D VFX authoring and transform inspection.
---

Run Node 20+ with cli.js in this skill folder. Resolve file paths before changing directory.

1. Run `node cli.js preset 0` (indices 0–11) or `node cli.js derive catalog.json skillId`. Save stdout as UTF-8 JSON. See examples/input.json. Edit enabled layers, normalized start/end, colors and counts. Use a fixed seed.
2. Run `node cli.js validate recipe.json` then `node cli.js sample recipe.json 0.2` at relevant seconds. Check cast timing and overlap with gameplay data separately.
3. Run `node cli.js build recipe.json new-folder` with a fresh output directory. Deliver effect.glb, effect-unity.json and editable effect.json. Report duration, node count and any limits.
4. For PNG, open the standalone SkillFlare3D index.html, load the recipe, check framing and export the sheet. Bloom and engine blending need separate setup. Do not claim engine playback from file checks.

Use node cli.js search <keyword> to find SF0001–SF3000. Run node cli.js recipe SF2452 or node cli.js mix heal lotus arc. For motion edits, set path and travel (0–4) on each relevant layer. Confirm timing at multiple points.

For aimed and timed combat VFX, use node cli.js patterns, then node cli.js cast fan frost or node cli.js cast options.json. Open examples/combat for 32 recipes. Run node cli.js paths recipe.json. Confirm caster-local +Y up / -Z forward, endpoint and seconds. Build writes paths.json. These trajectories are visual cues, not gameplay hits. MCP offers patterns, cast and paths.

For multi-stage patterns run node cli.js sequences and node cli.js cast driftglass frost. Preserve fixed track counts. Check parentShot and phase in paths.json. Intent labels describe VFX timing only.

For non-neon VFX start with node cli.js preset 12 (ice), 13 (volcanic) or 14 (forged blades). Use look studio, layer finish, roughness and glow. Compare the lit render and GLB separately. Vapor, microtexture, lights and ground are raster-only. Unity needs the Surface material.

For final path-traced shots run node cli.js film <recipe-or-job.json> <new-folder> --width 1920 --samples 64 --grid 80 --blend. For sequences specify --frame and --end. Requires Blender 5.2 with OpenVDB. See cinema/README.md. Keep maps and VDB files beside the saved shot. Verify rendered pixels and report whether the browser preview or Cycles was used.

Combat catalog (100 patterns, including 54 new effects in nine schools). From the SkillFlare3D directory use `node cli.js patterns` for IDs, `node cli.js sequences` for descriptions and `node cli.js cast fallcrown` to generate an example. Keep the stable mode ID. Check paths.json for branching times and positions. Gameplay logic is separate.
