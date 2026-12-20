# SkillFlare 3D

**오프라인 3D 스킬 이펙트 편집기** · Procedural 3D spell editor for game developers and coding agents. MIT.

![Editor](docs/preview.png)

[ZIP 다운로드 / Download](https://github.com/aidoc9339-web/SkillFlare3D/releases/latest) → 압축을 풀고 **index.html**을 WebGL 2 브라우저에서 여세요. 서버와 API 키가 필요 없습니다. Extract and open locally. Switch KR/EN in the toolbar.

## 1.1 · 3,000 SF recipes

**스킬 라이브러리**에서 SF0001–SF3000 또는 한글 이름을 검색하세요. SF2452는 카드 뽑기와 월광 참격입니다. 장르와 검색어는 목록을 필터링합니다. 랜덤은 검색 결과에서 고릅니다. **선택 조합으로 만들기**는 형태·속성·기본 경로를 사용하며 비워둔 항목은 무작위로 정합니다. 각 레이어에서 경로와 강도도 편집할 수 있습니다. 레시피 JSON으로 저장하세요.

The [SkillFlare catalog](SKILLFLARE-LICENSE.txt) supplies identifiers and labels. 10 forms × 10 fusions × 20 motions plus 100 genre actions × 10 forms generate editable effects on demand. Genre actions are interpretations using shared 3D paths and motifs. They do not simulate game mechanics. Layer paths follow global normalized clip time. Travel is a multiplier from 0 to 4. Use directional paths on multiple layers for a moving group. Old v1 recipes remain valid.

![Card draw](docs/library.png)

```sh
node cli.js search "카드"
node cli.js recipe SF2452
node cli.js mix heal lotus arc
```

MCP also exposes catalog (first 40 matches) and recipe (SF code).

## 처음 만들기 · Workflow

1. 12개 프리셋 중 하나를 선택합니다. 마법진, 궤도, 참격, 번개 등 레이어를 복제하고 시작과 종료 시점, 개수, 색, 크기, 회전을 바꿉니다. Select a preset, adjust layers and scrub the timeline. Orbit and zoom to check silhouettes.
2. JSON을 저장하면 레시피를 다시 편집할 수 있습니다. SkillForgeAI 카탈로그를 열면 ID로 스킬을 선택합니다. The importer approximates a preset, first color and duration. Review contact timing yourself. This tool authors visuals only.
3. GLB에는 메시와 Cast 변환 애니메이션이 들어갑니다. PNG는 현재 카메라의 투명 정사각형 이미지 또는 시트입니다. Check framing through the entire cast. Grid and preview bloom are excluded. Recreate additive blending and bloom in your engine.
4. 시트 프레임 수 N = ceil(duration × fps), 열 = ceil(√N), 행 = ceil(N / 열). Read left to right from the top row and stop at N. Reduce resolution, FPS or duration if above 32 Mi pixels or 8192 px on either axis.

## Engine handoff · 엔진

- **Unity** — Export Unity JSON. Copy engines/unity to Assets. Create a material using SkillFlare3D/Additive and attach SkillFlare3D to an empty dedicated object. Assign the JSON TextAsset to Source and material to Additive. Re-enable to replay. A one-shot disables its whole host. Built-in shader sample included. For a custom render pipeline supply a compatible unlit additive vertex-color shader. Each node creates a renderer. Pool repeated casts and profile on device.
- **Godot 4** — Import effect.glb with animation enabled, keep Cast non-looping. Attach engines/godot/skill_flare_3d.gd to a Node3D, assign the GLB as Clip and call cast(). Use additive material overrides for glow.
- **Unreal** — PNG 시트 방식입니다. Enable Python Editor Script Plugin and Editor Scripting Utilities. From the Python console run the following with absolute paths. Review and save the imported texture. Use a Niagara sprite renderer with an unlit additive SubUV material, set Sub Image Size to the columns and rows above and animate the index from 0 to N−1. The script imports a texture only. Niagara setup and 3D mesh animation import are manual.

```python
import runpy
tex = runpy.run_path("D:/SkillFlare3D/engines/unreal/skillflare3d.py")["import_sheet"]("D:/exports/sheet.png")
```

## Automation · Node 20+

```sh
node cli.js preset 2
node cli.js validate examples/input.json
node cli.js sample examples/input.json 0.25
node cli.js build examples/input.json new-directory
node cli.js derive catalog.json fireball
node cli.js mcp
```

No npm install for end users. Build writes GLB, Unity clip, stats and recipe to a new folder. MCP stdio supports example, validate, sample and derive. Register node with the absolute cli.js path and mcp argument. For Codex, Claude Code or Antigravity run `node install.js /path/to/skills` with the project's skill parent (.agents/skills or .claude/skills). Existing installs are protected.

See [recipe](examples/input.json) and [bounds](src/recipes.mjs). Layer times are fractions of duration. Sample takes seconds. Up to 16 layers, 400 active nodes, 0.25–10 s, 6–60 FPS. Fast spins and brief events can alias at low FPS. Keep JSON as source of truth.

## Development

Run npm ci, npm run bundle and npm test. Commit viewer.js and core.cjs for offline use. Includes [Three.js](THREE-LICENSE.txt). Verified GLB structure for all presets, Godot 4.4.1 editor animation tracks, Unity 6000.6 edit-mode mesh/key construction and UE 5.9 editor texture import. No gameplay or device performance test.
