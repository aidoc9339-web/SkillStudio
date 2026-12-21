# SkillFlare 3D

## 1.6 · 전투 연출 100종

SkillFlare 3D → 전투 연출 → 신규 54개를 선택하거나 계열별로 검색하세요. Enter로 생성하고 ‹ ›로 결과를 넘겨 보세요. [전체 목록과 편집 파일](docs/skills-100.md)

54 new effects across nine schools. Search all 100 combat patterns in Korean or English. Recipes describe animation and event timing. Implement gameplay damage, healing and collision in your engine.

![Falling Crown](docs/expansion.png)

**오프라인 3D 스킬 이펙트 편집기** · Procedural 3D spell editor for game developers and coding agents. MIT.

![Cycles render](docs/cinema-ice.png)

[ZIP 다운로드 / Download](https://github.com/aidoc9339-web/SkillFlare3D/releases/latest) → 압축을 풀고 **index.html**을 WebGL 2 브라우저에서 여세요. 서버와 API 키가 필요 없습니다. Extract and open locally. Switch KR/EN in the toolbar.

## 1.5 · Cinema

**영화 렌더**에서 시점과 해상도, 굴절률, 유체 유형을 정해 작업 파일을 저장하세요. Windows에서는 Render.cmd를 열고 작업 파일을 선택하면 됩니다. 최종 렌더에는 Blender 5.2와 Node.js 20 이상이 필요합니다.

Offline Cycles rendering adds refractive ice, five 4K texture maps and a buoyant 3D fluid solver with OpenVDB output. The browser remains the interactive preview. Use Render.cmd or node cli.js film with a fresh output folder.

[사용법 / Render guide](cinema/README.md) · [Animation sample](docs/Caldera.mp4)

![Volumetric fire](docs/cinema-lava.png)

## 1.4 · 실물 재질 / Studio lighting

![Icefall](docs/ice.png)

**빙하 균열 · 화산암 분출 · 강철 서약** 중 하나를 열고 레이어별로 재질과 거칠기, 발광 배율을 조정하세요. 광원 각도와 노출, 연무는 스킬 설정에서 조정합니다. 네온 모드는 기존 가산 합성 방식입니다. 이전 JSON을 열면 기본값으로 실물 재질이 적용됩니다. 기존 스타일이 필요하면 네온을 고르고 다시 저장하세요.

- **조명 포함 PNG**는 무대와 미세 표면 무늬, 그림자, 연무를 포함합니다. 투명 PNG와 시트는 지면과 안내선을 제외합니다.
- **GLB**는 메시와 정점 색, 기본 PBR 재질, 애니메이션을 저장합니다. 연무와 무대 조명, 미세 무늬는 브라우저 효과입니다. 얼음은 반사와 표면 색으로 표현하며 광학 굴절을 시뮬레이션하지 않습니다.
- **Unity**에서는 Surface 슬롯에 SkillFlare3D/Surface 재질을 지정하세요. 기존 Additive 슬롯은 발광 레이어에 필요합니다. 내장 렌더 파이프라인 예시입니다. URP/HDRP에서는 정점 색과 _Metallic, _Smoothness, _Glow를 지원하는 재질을 별도로 준비하세요.

Choose Studio (default) or Neon. Studio uses direct and environment lighting, contact shading, procedural detail and animated vapor. Try presets 12–14 via CLI or [examples](examples/ice.json). Set look to studio or classic, sun from −180 to 180, exposure from 0.2 to 2.5 and vapor from 0 to 1. Per layer use finish (auto, ice, slate, steel, brass, coal, silk, mist, light), roughness 0–1 and glow 0–3. Studio bloom starts above 1.5. For legacy additive rendering select Neon. Mesh exports retain base PBR materials, vertex colors and transforms. Lighting, procedural microdetail, fog, ground and vapor are preview effects. Use Studio PNG for the complete rendered frame. Ice is an artistic approximation, without optical refraction. Unity Built-in users should assign both Surface and Additive materials. The optional surface shader receives metallic, smoothness and emission through property blocks.

## 1.3 · 연계 연출 14종 / Sequences

![Moonthread Scouts](docs/moths.png)

**전투 연출 → 연계 연출**에서 동작과 속성을 선택하고 **새 연출 만들기**를 누르세요. 처음에는 유빙 등대가 열립니다. 경로 수와 발사 순서는 각 연출에 고정됩니다. 기존 편집을 유지하려면 먼저 JSON을 저장하세요. **시전자 · 경로**로 안내선을 끌 수 있습니다. [예제](examples/sequences)를 직접 열어도 됩니다.

|이름|Title|ID|동작|경로 수|초|
|---|---|---|---|---:|---:|
|갈대날 직조|Reed Loom|loom|전진하며 갈고리 날이 교차합니다.|4|2.8|
|유빙 등대|Driftglass Beacon|driftglass|이동하는 등대가 파편을 뿌리고 종점에서 개화합니다.|17|3|
|잿빛 씨앗밭|Ashseed Garden|cinderbeds|휴면 씨앗이 차례로 터지며 다음 씨앗을 깨웁니다.|7|2.8|
|황동 별종|Brass Chimes|chimes|종 모양 추들이 나선을 그리며 멀어집니다.|5|3|
|맥동 물레|Pulse Spindle|spindle|전진하는 회전축에서 리듬에 맞춰 별을 발사합니다.|9|3.2|
|갈림꽃 활|Forkbloom|seedbow|목표점에서 꽃봉오리가 갈라져 낫날이 퍼집니다.|13|2.4|
|걸어가는 가마|Walking Kiln|kiln|걸음을 따라 불씨의 원이 이동합니다.|12|3.6|
|도선 바늘|Relay Needle|relay|첫 바늘이 닿으면 전류가 주변 표식을 이어 갑니다.|5|2.3|
|파도쇄기|Tide Ram|ram|파도 쐐기가 돌진해 끝에서 물결을 일으킵니다.|1|1.6|
|유리비 정원|Glassrain Court|sleet|바닥 문양 안에 유리 종이 엇갈려 떨어집니다.|20|3.6|
|해씨 점화|Sunpod Ignition|sunpod|응축한 불씨가 탄도를 따라가며 폭발합니다.|1|2.5|
|겹잎 피난처|Folded Haven|haven|겹잎이 차례로 닫혀 시전자를 감쌉니다.|8|3.4|
|먹빛 매듭|Ink Knot|ink|어둠의 세 가닥이 한 지점으로 수렴합니다.|3|2.1|
|달실 정찰대|Moonthread Scouts|moths|날개 달린 등불이 떠올라 작은 별을 연속 발사합니다.|7|3.6|

Run `node cli.js sequences` to list staged casts or `node cli.js cast driftglass frost` to generate one. To export run `node cli.js build examples/sequences/moths.json new-folder`. Each sequence uses fixed track counts and timing. Theme, direction and applicable dimensions can be changed. The first 32 patterns remain available. 

paths.json includes one-based parentShot, phase and intent. For a moving emitter sample the parent at the child's launch time. Ashseed Garden triggers the next seed in place. Positions are relative to the initial caster. Do not apply actor motion twice. This pack supplies VFX and event cues only. Buffs, resource changes, damage, target selection and AI require game code.

## 1.2 · Combat director / 전투 연출

![Cast preview](docs/storm.png)

**전투 연출**에서 동작과 속성을 고르고 **새 연출 만들기**를 누르세요. 발사체 수, 거리, 방향, 높이, 반경, 발사 간격을 동작에 맞게 설정합니다. 시차는 전체 길이 중 첫 탄과 마지막 탄의 출발 시간 차이입니다. 연쇄는 자동으로 구간을 이어 줍니다. 새로 만들면 레이어가 교체되므로 수동 편집 후에는 JSON을 저장하세요. 발사 시각 목록을 클릭하면 해당 경로의 도착 시점으로 이동합니다.

- 전방 발사, 유도, 부채꼴, 귀환, 화살비, 운석, 연쇄, 회복, 방벽, 흡입 등 [32개 예제](examples/combat)를 **열기**로 불러올 수 있습니다. **라이브러리**에는 기존 SF 레시피가 있습니다.
- 시전자 모형과 점선, 바닥 표시는 미리보기 전용입니다. 돌진·도약도 이펙트 경로만 만듭니다. 캐릭터 이동, 피해 판정, 실제 적 추적은 게임에서 처리하세요.
- 궤적 JSON은 효과의 기준 경로입니다. 각 탄의 출발·도착 초, 좌표 및 등간격 표본 33개를 제공합니다. 로컬 축은 오른쪽 +X, 위쪽 +Y, 전방 −Z입니다. Unity에서는 Z를 반전합니다. 레이어별 높이·표시 구간·개수 편집과 별개이며 피격 기록이 아닙니다.
- 떼 지어 날아가는 탄은 프레임 수와 개수가 커질수록 비용이 증가합니다. 짧은 연쇄 동작은 FPS와 길이를 충분히 확보하세요.

Choose one of 32 original patterns and 10 visual themes, then Generate cast. A new cast rebuilds the layers. Save any hand edits first. Guides are preview-only. Shot timestamps jump to the end of a trajectory. Paths use caster-local coordinates (+Y up, −Z forward). Each entry contains launchSeconds, endSeconds and 33 equally spaced samples. These are authored motion cues, independent of layer visibility and offsets. Implement character animation, live targeting and collision in your game.

```sh
node cli.js patterns
node cli.js cast fan frost
node cli.js paths examples/combat/meteor.json
node cli.js build examples/combat/meteor.json meteor-export
```

Use a JSON file containing options as the cast argument for precise control, e.g. {"mode":"fan","shots":9,"angle":100,"range":8,"heading":30,"theme":"moon"}. Build includes paths.json for staged casts. MCP supports patterns, cast and paths. Up to 24 shots or 12 chain links. A chain splits a fixed 56% time window among its links. See [source](src/paths.mjs) for all controls.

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
3. GLB에는 메시와 Cast 변환 애니메이션이 들어갑니다. PNG는 현재 카메라의 투명 정사각형 이미지 또는 시트입니다. Check framing through the entire cast. Grid and preview bloom are excluded. Configure lighting and post-processing in your engine.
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
