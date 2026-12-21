# Cinema · Blender Cycles

## Windows에서 시작하기

1. Node.js 20 이상과 Blender 5.2를 준비합니다. 이 프로젝트는 Blender 5.2의 Python, NumPy와 OpenVDB를 사용합니다. 브라우저 미리보기는 별도 설치 없이 작동합니다.
2. index.html을 열고 원하는 장면으로 이동한 뒤 **영화 렌더**를 누릅니다. 처음에는 960×540, 16 샘플, 64 격자로 확인하세요. 최종 출력은 3840×2160, 64–128 샘플, 96–128 격자를 권장합니다.
3. 렌더 작업을 저장합니다. **Render.cmd**를 실행해 다운로드한 shot.film.json을 선택합니다. 파일을 Render.cmd 위로 끌어도 됩니다. 입력 옆에 타임스탬프가 붙은 새 폴더가 생깁니다. Blender를 못 찾으면 BLENDER_PATH 환경 변수에 blender.exe의 전체 경로를 지정합니다.
4. frame-XXXX.png가 최종 이미지입니다. shot.blend는 마지막 프레임의 편집 가능한 장면입니다. maps 폴더와 field-XXXX.vdb를 함께 보관하세요. 다른 프레임을 만들려면 원래 JSON을 사용하세요.

작업 파일에는 레시피와 선택 시점이 함께 들어갑니다. 카메라는 Auto로 자동 구도를 잡거나 Viewport로 현재 카메라를 저장합니다. 결과 화면은 16:9입니다. 해상도와 샘플 수, 얼음의 굴절률, 유체 유형 및 격자 크기를 설정할 수 있습니다. Auto에서는 불꽃과 용암석에 화염과 연기를, 얼음에는 저층 안개를 적용합니다. 연무 수치가 0이면 유체도 보이지 않습니다.

## CLI

From the SkillFlare3D folder with Node 20+ and Blender 5.2 on PATH, or BLENDER_PATH set to its executable:

```sh
node cli.js film examples/ice.json ice-shot --width 3840 --samples 96 --ior 1.31 --grid 96 --blend
node cli.js film examples/lava.json fire-shot --width 3840 --samples 96 --grid 128 --blend
node cli.js film examples/lava.json sequence --width 960 --samples 16 --grid 96 --frame 0 --end 57 --maps fire-shot/maps
ffmpeg -framerate 24 -i sequence/frame-%04d.png -c:v libx264 -pix_fmt yuv420p caldera.mp4
```

Each destination must be new. A film job JSON, recipe or SkillStudio project containing SkillFlare3D is accepted. SkillStudio also supports the same film command from its own root. The Blender process opens a new factory scene in background mode. No existing editor file is edited.

- **Still** — default 1920×1080, 64 samples, normalized time 0.48 for plain recipes. Frame numbers run from 0 to ceil(duration × FPS) inclusive. A shot uses the nearest baked frame.
- **Sequence** — inclusive end, one 16-bit RGBA PNG per frame. Omit the last endpoint for loops. Allow space for PNGs and per-frame sparse grids. FFmpeg is optional.
- **Materials** — five native 4096² linear data maps in maps/ are synthesized from deterministic multiscale mineral noise. A normal map, fissure mask, mineral color, relief and roughness drive box-projected nodes. Use --maps DIR to reuse the set.
- **Light transport** — Cycles traces transmissive dielectric surfaces with configurable IOR (1–2), surface roughness, absorption on selected solid crystals and up to twelve transmission bounces. Default ice IOR is an artist setting. No spectral dispersion.
- **Fluid** — --fluid auto, fire, mist or off. The CPU solver evolves a 3D field at 30 steps/sec using trilinear semi-Lagrangian advection, buoyancy, pressure projection via FFT, damped boundaries, cooling and smoke production. Density and flame are saved to OpenVDB. Cycles samples a blackbody emission approximation. --grid accepts 48, 64, 80, 96 or 128 cells per side. For casts the local plume follows the first path. Other tracks retain their existing geometry. No obstacle coupling or chemical reaction model.
- **Other options** — --transparent removes the ground, backdrop and loose gravel. --device cpu forces a CPU render. --blend saves the last frame only. GPU selection defaults to OptiX, CUDA, HIP or Metal if available. Use a lower resolution or CPU for limited VRAM.

The offline renderer reuses the authored timing and mesh positions, with separate lighting, surface treatments and decorative rubble. Browser previews and animated GLB / Unity clips do not contain the offline path tracer, VDB domain or camera rig. A final shot still needs visual review. No game is launched.
