---
name: skillstudio
description: Orchestrate the SkillStudio toolbox for game skill design, balance, QA and multi-tool project reports. Use when routing a catalog or coordinating several skill editors.
---

Find cli.js beside this installed skill or two folders above in the repository. Use Node 20+. Read examples/project.json first. Use node cli.js list for tool IDs. Use quoted absolute paths.

Run derive on a SkillForgeAI catalog and optional skill ID to create starting inputs. Inspect skipped entries and assumptions. Keep authored project data on a separate path. Do not present placeholders, an empty link set or a missing PNG as evidence. Run batch on the resulting project and run ToolName input.json for detail. Use build with a fresh destination for a full export. For media-dependent tools use the editor or standalone tool. Explain findings, input gaps and what was actually tested. Never start a game just to gather evidence.

For 3D effects, check the derived SkillFlare3D recipe for the selected ID. CLI build exports effect.glb and effect-unity.json alongside effect.json. Verify timing independently. Use the browser for transparent PNG sheets.

For a matching SF code run node tools/SkillFlare3D/cli.js recipe SF2452 and use the resulting object in project.inputs.SkillFlare3D.

For combat motion, run node tools/SkillFlare3D/cli.js cast meteor ember and assign the result to inputs.SkillFlare3D. Inspect paths.json in the build for reference positions and seconds.

For multi-stage patterns run node tools/SkillFlare3D/cli.js sequences and node tools/SkillFlare3D/cli.js cast driftglass frost. Preserve fixed track counts. Check parentShot and phase in paths.json. Intent labels describe VFX timing only.

For non-neon VFX start with node tools/SkillFlare3D/cli.js preset 12 (ice), 13 (volcanic) or 14 (forged blades). Use look studio, layer finish, roughness and glow. Compare the lit render and GLB separately. Vapor, microtexture, lights and ground are raster-only. Unity needs the Surface material.

For final path-traced shots run node cli.js film <recipe-or-job.json> <new-folder> --width 1920 --samples 64 --grid 80 --blend. For sequences specify --frame and --end. Requires Blender 5.2 with OpenVDB. See tools/SkillFlare3D/cinema/README.md. Keep maps and VDB files beside the saved shot. Verify rendered pixels and report whether the browser preview or Cycles was used.

Combat catalog (100 patterns, including 54 new effects in nine schools). From the SkillFlare3D directory use `node cli.js patterns` for IDs, `node cli.js sequences` for descriptions and `node cli.js cast fallcrown` to generate an example. Keep the stable mode ID. Check paths.json for branching times and positions. Gameplay logic is separate.
