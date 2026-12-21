# SkillStudio

## 1.7 · 전투 연출 100종

SkillFlare 3D → 전투 연출 → 신규 54개를 선택하거나 계열별로 검색하세요. Enter로 생성하고 ‹ ›로 결과를 넘겨 보세요. [전체 목록과 편집 파일](tools/SkillFlare3D/docs/skills-100.md)

54 new effects across nine schools. Search all 100 combat patterns in Korean or English. Recipes describe animation and event timing. Implement gameplay damage, healing and collision in your engine.

![Falling Crown](tools/SkillFlare3D/docs/expansion.png)

**게임 스킬 제작과 검사를 한 프로젝트에서 관리하는 오프라인 편집기**
Offline controller for the Skill series · Korean / English · MIT

[Download ZIP](https://github.com/aidoc9339-web/SkillStudio/releases/latest) · [Tool list](registry.json) · [Example](examples/project.json)

![SkillStudio project](docs/studio.png)

## v1.6 · SkillFlare 3D Cinema

**영화 렌더**에서 시점과 해상도, 굴절률, 유체 유형을 정해 작업 파일을 저장하세요. Windows에서는 Render.cmd를 열고 작업 파일을 선택하면 됩니다. 최종 렌더에는 Blender 5.2와 Node.js 20 이상이 필요합니다.

Offline Cycles rendering adds refractive ice, five 4K texture maps and a buoyant 3D fluid solver with OpenVDB output. The browser remains the interactive preview. Use Render.cmd or node cli.js film with a fresh output folder.

[사용법 / Render guide](tools/SkillFlare3D/cinema/README.md) · [Animation sample](tools/SkillFlare3D/docs/Caldera.mp4)

![Cycles render](tools/SkillFlare3D/docs/cinema-lava.png)

## v1.5 · Studio lighting

SkillFlare 3D에서 새 실물 재질과 조명 포함 PNG를 사용하세요. See [render options and engine limitations](tools/SkillFlare3D/README.md).

## v1.4 · 연계 연출 14종

Open SkillFlare 3D and choose a staged sequence. See the [catalog](tools/SkillFlare3D/README.md) for names, fixed path counts and CLI examples.

## v1.3 · Combat director

SkillFlare 3D → 전투 연출에서 32가지 동작을 만들고 프로젝트에 저장하세요. Open Combat in SkillFlare 3D, generate a cast and capture it. CLI build includes paths.json for staged casts. See [motion controls](tools/SkillFlare3D/README.md).

## v1.2 · 3D library

SkillFlare 3D에서 SF0001–SF3000을 검색하고 레이어별 경로와 강도를 편집하세요. Search the 3D library by the same SF number as in 2D. Genre effects use shared 3D motifs and motion paths. Save the edited recipe in the project.

## v1.1 · 20 editors

**3D 이펙트 제작**에서 SkillFlare 3D를 열거나 SkillForge AI 설계서에서 원하는 스킬을 전달하세요. WebGL 2가 필요합니다. 레이어를 편집하고 프로젝트에 추가하면 일괄 검사와 저장에 포함됩니다. 시트 자동 전달은 2D 전용입니다. PNG와 WAV 원본은 별도로 보관하세요.

Open SkillFlare 3D directly or route a catalog skill. A handoff approximates timing and color. Check it visually. CLI build exports animated GLB, Unity clip and editable recipe for projects containing SkillFlare3D. See [engine instructions](tools/SkillFlare3D/README.md#engine-handoff--엔진) or the [standalone editor](https://github.com/aidoc9339-web/SkillFlare3D). Existing v1 project files remain supported.

## 3분 사용법

1. ZIP을 풀고 index.html을 엽니다. **설계서 편집**으로 SkillForge AI에서 스킬을 만들거나 기존 카탈로그를 엽니다.
2. 편집기의 **변경 적용**과 상단 **프로젝트에 추가**를 누릅니다. 설계서 전달에서 스킬과 목적지를 선택합니다. 기본 선택에는 새 입력만 포함됩니다. 기존 입력을 선택하면 교체합니다.
3. 왼쪽에서 도구를 전환합니다. 점은 프로젝트에 들어간 도구입니다. 적용된 변경은 전환하거나 저장할 때 반영됩니다. 예제를 그대로 쓰려면 직접 프로젝트에 추가하세요.
4. SkillFlare에서 **시트 전달**로 SkillJudge 또는 SkillReadability에 현재 시트를 보냅니다. 판정 반경과 좌표는 직접 확인하세요.
5. **일괄 검사**에서 항목별 보고서를 열고 필요하면 목록에서 제외합니다. **프로젝트 저장**은 JSON을 내려받습니다. 새로고침 전 저장하세요.

이 파일은 도구별 JSON 설정을 보존합니다. PNG·WAV 원본, 불러온 이미지, 전투 미리보기와 개별 편집기의 임시 상태는 포함하지 않습니다. 원본을 다시 연결하세요. 이전 상태는 마지막 프로젝트 교체·전달·제외 시점 한 건입니다. 예제와 자동 생성된 전투 조건은 실측값이 아닙니다.

## Workflow

Open index.html after extraction. Edit or import a SkillForge AI catalog. Include the input and route it to selected editors. Select a skill for Judge and Flare. Other derived inputs use the whole catalog. Regression uses a previous catalog when available. Routing is a snapshot. Re-route explicitly to replace older inputs. Use the side menu to work with independent tools. Apply edits inside each tool before switching. Include unchanged samples explicitly if wanted.

Save the shared project before closing. A project contains JSON inputs only. Reattach binary media after opening it. The batch report is a summary of the included inputs. Image analysis needs pixels, audio estimates differ from measured samples, drafts require confirmation, and traces require real events. Use the individual editor for media checks and exports.

## CLI, agent skills and MCP

Node 20+ with no runtime packages. The checked-in browser bundle can be rebuilt with npm install and npm run bundle.

```sh
node cli.js list
node cli.js derive examples/project.json arc
node cli.js batch examples/project.json
node cli.js build examples/project.json new-output
node install.js "/path/to/project/.agents/skills"
node install.js "/path/to/project/.claude/skills"
```

Use derive with a catalog or project, optionally followed by a skill ID and an earlier catalog. Save stdout as a new project. Batch --strict exits 1 for review or missing evidence. Invalid input exits 2. Use run with the editor ID and its own JSON. Build creates fresh directories. For Codex and Antigravity use .agents/skills, for Claude Code use .claude/skills. Optional MCP over stdio accepts in-memory JSON only.

```json
{"mcpServers":{"skillstudio":{"command":"node","args":["/absolute/path/SkillStudio/cli.js","mcp"]}}}
```

Each bundled editor preserves its own license in tools. Its HTML loads the local bridge for project transfer. Engine data adapters are included with their original instructions. Media and game runtime capture remain separate workflows.
