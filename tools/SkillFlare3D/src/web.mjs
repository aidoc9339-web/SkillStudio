import { studio } from "./stage.mjs";
import { finishes } from "./surfaces.mjs";
import { director, guides, guidePose } from "./director.mjs";
import { browser } from "./browser.mjs";
import { routes } from "./recipes.mjs";
import * as T from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { build } from "./model.mjs";
import {
  shapes,
  names,
  preset,
  presets,
  fromForge,
  layer,
  validate,
  ranges,
} from "./recipes.mjs";
import { glb } from "./export.mjs";

const $ = (id) => document.getElementById(id),
  el = (tag, text, cls) => {
    const elem = document.createElement(tag);
    if (text !== undefined) elem.textContent = text;
    if (cls) elem.className = cls;
    return elem;
  };
import { cast } from "./cast.mjs";
let d = cast({ mode: "fallcrown" }),
  active = 0,
  u = 0.45,
  playing = true,
  en = !navigator.language.startsWith("ko"),
  sceneModel,
  prevTime = 0,
  exporting = false;
const history = [],
  t = (a, b) => (en ? b : a);
const canvas = $("view"),
  stage = $("stage");
function error(e) {
  $("message").textContent = e?.message || String(e || "");
}
const context = canvas.getContext("webgl2", {
  alpha: true,
  antialias: true,
  preserveDrawingBuffer: true,
});
if (!context) {
  error(
    "WebGL 2 필요 · Enable graphics acceleration or use the CLI to export GLB.",
  );
  throw Error("WebGL2 required");
}
const renderer = new T.WebGLRenderer({
  canvas,
  context,
  alpha: true,
  antialias: true,
  preserveDrawingBuffer: true,
});
const scene = new T.Scene(),
  camera = new T.PerspectiveCamera(42, 1, 0.01, 400);
scene.background = new T.Color(0x060b16);
const orbit = new OrbitControls(camera, canvas);
orbit.enableDamping = true;
orbit.minDistance = 0.45;
orbit.maxDistance = 155;
const grid = new T.GridHelper(22, 44, 0x285473, 0x182943);
grid.position.y = -0.06;
grid.material.transparent = true;
grid.material.opacity = 0.45;
grid.visible = false;
grid.position.y = 0.008;
scene.add(grid, guides);
const rig = studio(scene, renderer);
const composer = new EffectComposer(renderer);
const glow = new UnrealBloomPass(new T.Vector2(400, 400), 1, 0.13, 0.32);
composer.addPass(new RenderPass(scene, camera));
composer.addPass(glow);
composer.addPass(new OutputPass());
function resize() {
  const w = canvas.clientWidth,
    h = canvas.clientHeight;
  if (!w || !h) return;
  const ratio = Math.min(1.6, window.devicePixelRatio || 1, 1250 / w);
  renderer.setPixelRatio(ratio);
  renderer.setSize(w, h, false);
  composer.setPixelRatio(ratio);
  composer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(stage);
resize();
function fit(top = false) {
  const bounds = new T.Box3();
  if (d.cast) bounds.expandByObject(guides, true);
  for (const v of [0.06, 0.18, 0.27, 0.38, 0.5, 0.62, 0.76, 0.87, 0.95]) {
    sceneModel.pose(v);
    bounds.expandByObject(sceneModel.root, true);
  }
  sceneModel.pose(u);
  const c = bounds.getCenter(new T.Vector3()),
    size = bounds.getSize(new T.Vector3());
  const radius =
    (Math.max(0.45, size.x, size.y, size.z) *
      (d.cast ? 1.34 : d.look === "classic" ? 2.08 : 1.55)) /
    Math.min(1, camera.aspect);
  if (!top) c.y -= (d.cast ? 0.025 : 0.085) * Math.max(size.x, size.z);
  orbit.target.copy(c);
  camera.position
    .copy(c)
    .add(
      new T.Vector3(
        ...(top
          ? [0, 1, 0.001]
          : d.cast
            ? [1.03, 0.99, 1.3]
            : [0.8, 0.53, 1.36]),
      )
        .normalize()
        .multiplyScalar(radius),
    );
  orbit.update();
}
function controls(container, source, keys, translations, global = false) {
  container.replaceChildren();
  for (const [i, key] of keys.entries()) {
    const label = el(
      "label",
      translations[i],
      ["type", "name"].includes(key) ? "wide" : "",
    );
    const input = el(
      ["type", "path", "finish"].includes(key) ? "select" : "input",
    );
    if (key === "type")
      shapes.forEach((k, j) => input.add(new Option(t(names[j], k), k)));
    else if (key === "path")
      routes.forEach(([id, ko, name]) =>
        input.add(new Option(t(ko, name), id)),
      );
    else if (key === "finish")
      finishes.forEach(([id, ko, en]) => input.add(new Option(t(ko, en), id)));
    else if (key === "color") input.type = "color";
    else if (key !== "name") {
      input.type = "number";
      input.step =
        { count: 1, tilt: 5, yaw: 5, fps: 1, seed: 1, start: 0.01, end: 0.01 }[
          key
        ] || 0.05;
      const limits =
        ranges[key] ||
        (key === "travel" && [0, 4]) ||
        {
          vapor: [0, 1],
          glow: [0, 3],
          roughness: [0, 1],
          sun: [-180, 180],
          exposure: [0.2, 2.5],
          duration: [0.25, 10],
          fps: [6, 60],
          bloom: [0, 3],
          seed: [0, 2147483647],
        }[key];
      if (limits) {
        input.min = limits[0];
        input.max = limits[1];
      }
    }
    input.value = source[key];
    input.dataset.field = key;
    input.onchange = () => {
      const next = structuredClone(d),
        obj = global ? next : next.layers[active];
      const value = input.type === "number" ? input.valueAsNumber : input.value;
      if (key === "type")
        next.layers[active] = layer(value, {
          ...(obj.role ? { role: obj.role } : {}),
          path: obj.path ?? "still",
          travel: obj.travel ?? 1,
          color: obj.color,
          size: obj.size,
          start: obj.start,
          end: obj.end,
          enabled: obj.enabled,
        });
      else {
        obj[key] = value;
        if (key === "finish") delete obj.roughness;
      }
      if (!replace(next, active, ["path", "travel"].includes(key)))
        input.value = source[key];
    };
    label.append(input);
    container.append(label);
  }
}
let tab = "rpg";
function show(id) {
  tab = id;
  for (const [btn, div] of [
    ["sf", "old"],
    ["rpg", "director"],
  ]) {
    $(btn).classList.toggle("selected", id === btn);
    $(div).hidden = id !== btn;
  }
}
$("rpg").onclick = () => show("rpg");
$("sf").onclick = () => show("sf");
function sync() {
  $("filmOpen").textContent = t("영화 렌더", "Cinema");
  $("filmSize").textContent = t("해상도", "Resolution");
  $("filmQuality").textContent = t("광선 샘플", "Samples");
  $("filmGas").textContent = t("3D 유체", "3D fluid");
  $("filmCells").textContent = t("격자 한 변", "Grid side");
  $("filmRefraction").textContent = t("얼음 굴절률", "Ice IOR");
  $("filmView").textContent = t("카메라", "Camera");
  $("filmHelp").textContent = t(
    "현재 시점을 Blender에서 렌더합니다. 작업 파일을 저장한 다음 도구 폴더의 Render.cmd를 실행해 이 파일을 선택하세요. Node.js 20 이상과 Blender 5.2가 필요합니다.",
    "Save this shot, then run Render.cmd in the tool folder and select the downloaded job. Requires Node 20+ and Blender 5.2.",
  );
  $("filmSave").textContent = t("렌더 작업 저장 ↓", "Save render job ↓");

  $("look").value = d.look || "studio";
  $("look").options[0].text = t("실물 재질", "Studio");
  $("look").options[1].text = t("네온", "Neon");
  $("stills").textContent = t("재질 예제", "Materials");
  $("showcase").replaceChildren(
    ...[12, 13, 14].map((i) => {
      const b = el("button", t(presets[i][1], presets[i][0]));
      b.onclick = () => {
        u = 0.46;
        replace(preset(i));
      };
      return b;
    }),
  );

  $("rpg").textContent = t("전투 연출", "Combat");
  $("sf").textContent = t("라이브러리", "Library");
  director(
    d,
    t,
    (v) => {
      if (replace(v)) {
        u = 0.42;
        playing = true;
      }
    },
    save,
    (v) => {
      u = v;
      playing = false;
    },
  );
  show(tab);

  browser(t, (v) => replace(v));
  $("libtitle").textContent = t("스킬 라이브러리", "Skill library");
  document.documentElement.lang = en ? "en" : "ko";
  const translations = {
    lang: ["EN", "한국어"],
    load: ["열기", "Open"],
    undo: ["되돌리기", "Undo"],
    export: ["내보내기", "Export"],
    fit: ["화면 맞춤", "Fit"],
    grid: ["격자", "Grid"],
    top: ["위에서", "Top"],
    catalog: ["효과 프리셋", "Presets"],
    props: ["레이어 설정", "Layer"],
    clip: ["스킬 설정", "Clip"],
    layers: ["레이어", "Layers"],
    clone: ["복제", "Duplicate"],
    plus: ["+ 추가", "+ Layer"],
    heading: ["효과 내보내기", "Export effect"],
    portrait: ["조명 포함 PNG", "Studio PNG"],
    still: ["현재 프레임 ↓", "Frame ↓"],
    atlas: ["PNG 시트 ↓", "PNG sheet ↓"],
    note: [
      "실물 재질 GLB에는 메시와 기본 재질, 애니메이션이 들어갑니다. 조명·바닥·연무·표면 무늬까지 저장하려면 조명 포함 PNG를 사용하세요.",
      "GLB stores mesh animation and base materials. Use Studio PNG to capture lights, surface detail, ground and vapor.",
    ],
    presetTip: [
      "선택하면 현재 효과를 교체합니다. 되돌리기로 복원할 수 있습니다.",
      "Selecting a preset replaces the current effect. Undo restores it.",
    ],
    tip: [
      "드래그로 회전, 휠로 확대, 오른쪽 드래그로 이동합니다. 시작과 끝은 전체 길이의 비율입니다. 변경 후 Enter를 누르세요.",
      "Drag to orbit, scroll to zoom and right-drag to pan. Start and end are fractions of the clip. Press Enter or leave a field to apply.",
    ],
  };
  for (const [k, v] of Object.entries(translations)) $(k).textContent = t(...v);
  $("title").textContent = d.name;
  $("undo").disabled = !history.length;
  $("active").textContent =
    String(active + 1).padStart(2, "0") + " / " + d.layers.length;
  $("remove").disabled = d.layers.length === 1;
  $("presets").replaceChildren(
    ...presets.map(([name, ko, layers], i) => {
      const b = el(
        "button",
        undefined,
        "preset" + (d.name === name ? " selected" : ""),
      );
      const icon = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "svg",
      );
      icon.setAttribute("width", "34");
      icon.setAttribute("height", "34");
      icon.setAttribute("viewBox", "-20 -20 40 40");
      for (let j = 0; j < 4 + (i % 5); j++) {
        const ring = document.createElementNS(icon.namespaceURI, "ellipse");
        for (const [k, v] of Object.entries({
          rx: 16,
          ry: 4 + (i % 4),
          stroke: layers[j % layers.length].color,
          fill: "none",
          transform: "rotate(" + ((j * 180) / (4 + (i % 5)) + i * 15) + ")",
        }))
          ring.setAttribute(k, v);
        icon.append(ring);
      }
      const title = el("span", t(ko, name));
      title.append(el("small", t(name, layers.length + " layers")));
      b.append(icon, title);
      b.onclick = () => {
        u = 0.45;
        replace(preset(i), 0, true);
      };
      return b;
    }),
  );
  const current = d.layers[active];
  controls(
    $("fields"),
    {
      finish: "auto",
      glow: 1,
      roughness:
        sceneModel.nodes.find((n) => n.mesh.name.startsWith("L" + active + "_"))
          ?.mesh.material.roughness ?? 0.5,
      path: "still",
      travel: 1,
      ...current,
    },
    [
      "type",
      "finish",
      "roughness",
      "glow",
      "color",
      "count",
      "size",
      "height",
      "tilt",
      "yaw",
      "spin",
      "path",
      "travel",
      "start",
      "end",
    ],
    t(
      [
        "형태",
        "재질",
        "거칠기",
        "발광 배율",
        "색상",
        "개수",
        "크기",
        "높이",
        "기울기 °",
        "방향 °",
        "회전 수",
        "이동 경로",
        "이동 강도",
        "시작 0–1",
        "끝 0–1",
      ],
      [
        "Shape",
        "Finish",
        "Roughness",
        "Emission gain",
        "Color",
        "Count",
        "Scale",
        "Height",
        "Tilt °",
        "Yaw °",
        "Turns",
        "Path",
        "Travel",
        "Start 0–1",
        "End 0–1",
      ],
    ),
  );
  controls(
    $("global"),
    { vapor: d.cast ? 0.32 : 0.39, sun: 55, exposure: 1, ...d },
    ["name", "duration", "fps", "seed", "bloom", "sun", "exposure", "vapor"],
    t(
      [
        "스킬 이름",
        "길이 (초)",
        "FPS",
        "시드",
        "블룸 (>1.5)",
        "광원 각도",
        "노출",
        "연무",
      ],
      [
        "Skill name",
        "Seconds",
        "FPS",
        "Seed",
        "Bloom",
        "Sun °",
        "Exposure",
        "Vapor",
      ],
    ),
    true,
  );
  if (d.look === "classic")
    for (const key of [
      "roughness",
      "finish",
      "sun",
      "exposure",
      "vapor",
      "glow",
    ])
      document.querySelector(
        '[data-field="' + key + '"]',
      ).parentElement.hidden = true;
  if (current.role) {
    for (const key of ["path", "travel"]) {
      const f = document.querySelector('[data-field="' + key + '"]');
      f.parentElement.hidden = true;
    }
    $("props").textContent += " · " + current.role;
  }
  $("tracks").replaceChildren(
    ...d.layers.map((l, i) => {
      const row = el("div", undefined, "track"),
        c = el("input"),
        b = el(
          "button",
          i +
            1 +
            " · " +
            (l.role
              ? t(
                  {
                    source: "중심",
                    sparks: "불티",
                    head: "본체",
                    flash: "섬광",
                    impact: "충돌",
                    mark: "예고",
                    link: "연결",
                  }[l.role] || "잔광 " + l.role.at(-1),
                  l.role,
                )
              : t(names[shapes.indexOf(l.type)], l.type)),
          i === active ? "selected" : "",
        ),
        bar = el("div", undefined, "strip"),
        fill = el("i");
      c.type = "checkbox";
      c.checked = l.enabled;
      c.onchange = () => {
        const next = structuredClone(d);
        next.layers[i].enabled = c.checked;
        if (!replace(next, i, false)) c.checked = !c.checked;
      };
      b.onclick = () => {
        active = i;
        sync();
      };
      Object.assign(fill.style, {
        left: 100 * l.start + "%",
        width: 100 * (l.end - l.start) + "%",
        background: l.color,
        opacity: l.enabled ? 0.88 : 0.15,
      });
      bar.append(fill);
      bar.onclick = (e) => {
        active = i;
        u = (e.clientX - bar.getBoundingClientRect().left) / bar.clientWidth;
        playing = false;
        sync();
      };
      row.append(c, b, bar);
      return row;
    }),
  );
  $("counter").textContent =
    sceneModel.nodes.length +
    " MESHES · " +
    sceneModel.stats.frames +
    " FRAMES";
  $("grid").classList.toggle("selected", grid.visible);
}
function replace(next, index = 0, refit = true, remember = true) {
  try {
    const model = build(next);
    if (remember && sceneModel) {
      history.push({ d, active });
      if (history.length > 40) history.shift();
    }
    if (sceneModel) {
      scene.remove(sceneModel.root);
      sceneModel.dispose();
    }
    d = next;
    sceneModel = model;
    active = index;
    scene.add(model.root);
    rig.setup(d, model);
    glow.strength = (d.look === "classic" ? 0.26 : 0.045) * d.bloom;
    glow.threshold = d.look === "classic" ? 0.32 : 1.15;
    if (d.cast && refit) tab = "rpg";
    sync();
    if (refit) fit();
    error("");
    return true;
  } catch (e) {
    error(e);
    return false;
  }
}
function save(name, data) {
  const a = el("a");
  a.download = name;
  a.href = URL.createObjectURL(
    data instanceof Blob
      ? data
      : new Blob([
          typeof data === "string"
            ? data
            : data instanceof ArrayBuffer
              ? data
              : JSON.stringify(data, null, 2),
        ]),
  );
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
$("lang").onclick = () => {
  en = !en;
  sync();
};
$("load").onclick = () => {
  const input = el("input");
  input.type = "file";
  input.accept = ".json";
  input.onchange = async () => {
    try {
      const file = input.files[0];
      if (!file) return;
      const value = JSON.parse(await file.text());
      if (value.format === "skillflare-film-1") {
        const opts = value.settings;
        if (!(
          opts?.time >= 0 &&
          opts.time <= 1 &&
          opts.ior >= 1 &&
          opts.ior <= 2
        ))
          throw Error("Invalid render job");
        if (
          opts.camera &&
          ![opts.camera.eye, opts.camera.target].every(
            (v) =>
              Array.isArray(v) &&
              v.length === 3 &&
              v.every((x) => Number.isFinite(x) && Math.abs(x) <= 10000),
          )
        )
          throw Error("Invalid camera");
        if (!replace(value.recipe)) return;
        u = Number(opts.time);
        playing = false;
        for (const [k, id] of Object.entries({
          width: "filmWidth",
          grid: "filmGrid",
          samples: "filmSamples",
          ior: "filmIOR",
          fluid: "filmFluid",
        }))
          $(id).value = opts[k];
        $("filmCamera").value = opts.camera ? "current" : "auto";
        if (opts.camera) {
          orbit.target.fromArray(opts.camera.target);
          camera.position.fromArray(opts.camera.eye);
          orbit.update();
        }
      } else if (value.skills) {
        const id = prompt(
          t("가져올 스킬 ID", "Skill ID") +
            " · " +
            value.skills.map((s) => s.id).join(", "),
          value.skills[0].id,
        );
        if (id) replace(fromForge(value, id));
      } else replace(value);
    } catch (e) {
      error(e);
    }
  };
  input.click();
};
$("undo").onclick = () => {
  const h = history.pop();
  if (h) replace(h.d, h.active, true, false);
};
$("save").onclick = () => save("effect.json", d);
$("play").onclick = () => (playing = !playing);
$("fit").onclick = () => fit();
$("top").onclick = () => fit(true);
$("grid").onclick = () => {
  grid.visible = !grid.visible;
  $("grid").classList.toggle("selected", grid.visible);
};
$("scrub").oninput = (e) => {
  u = e.target.value / 1000;
  playing = false;
};
for (const [id, dir] of [
  ["next", 1],
  ["prev", -1],
])
  $(id).onclick = () => {
    playing = false;
    u = Math.max(0, Math.min(1, u + dir / sceneModel.stats.frames));
  };
$("plus").onclick = () => {
  const v = structuredClone(d);
  v.layers.push(layer("nova"));
  replace(v, v.layers.length - 1, false);
};
$("clone").onclick = () => {
  const v = structuredClone(d);
  v.layers.push({
    ...v.layers[active],
    yaw: ((v.layers[active].yaw + 225) % 360) - 180,
  });
  replace(v, v.layers.length - 1, false);
};
$("remove").onclick = () => {
  const v = structuredClone(d);
  v.layers.splice(active, 1);
  replace(v, Math.min(active, v.layers.length - 1), false);
};
$("export").onclick = () => {
  playing = false;
  $("progress").textContent = "";
  $("dialog").showModal();
  details();
};
$("close").onclick = () => $("dialog").close();
function details() {
  const frames = sceneModel.stats.frames,
    cols = Math.ceil(Math.sqrt(frames)),
    rows = Math.ceil(frames / cols);
  $("details").textContent =
    t(
      "조명 포함 PNG는 선택 크기의 두 배 너비로 저장합니다. 투명 PNG는 바닥·격자·블룸을 제외합니다. ",
      "Studio PNG uses twice the selected width. Transparent PNG omits ground, grid and bloom. ",
    ) +
    frames +
    " frames · " +
    cols +
    " × " +
    rows +
    " · " +
    cols * $("pixels").value +
    " × " +
    rows * $("pixels").value +
    " px";
}
$("pixels").onchange = details;
async function work(fn) {
  if (exporting) return;
  exporting = true;
  $("close").disabled = true;
  $("progress").textContent = "…";
  try {
    await fn();
    $("progress").textContent = t("내보내기 완료", "Exported");
  } catch (e) {
    $("progress").textContent = e.message;
  } finally {
    exporting = false;
    $("close").disabled = false;
    resize();
  }
}
$("dialog").oncancel = (e) => {
  if (exporting) e.preventDefault();
};
$("glb").onclick = () => work(async () => save("effect.glb", await glb(d)));
async function raster(sheet) {
  const side = +$("pixels").value,
    frames = sheet ? sceneModel.stats.frames : 1,
    cols = Math.ceil(Math.sqrt(frames)),
    rows = Math.ceil(frames / cols);
  if (
    cols * rows * side * side > 33554432 ||
    Math.max(cols, rows) * side > 8192
  )
    throw Error(
      "Use a smaller size or fewer frames (32 MP / 8192 px maximum).",
    );
  const out = el("canvas");
  out.width = cols * side;
  out.height = rows * side;
  const ctx = out.getContext("2d"),
    bg = scene.background,
    show = grid.visible,
    showGuides = guides.visible;
  const square = camera.clone();
  square.aspect = 1;
  square.updateProjectionMatrix();
  try {
    renderer.setPixelRatio(1);
    renderer.setSize(side, side, false);
    scene.background = null;
    renderer.setClearColor(0x000000, 0);
    rig.floor.visible = false;
    grid.visible = false;
    guides.visible = false;
    for (let i = 0; i < frames; i++) {
      sceneModel.pose(sheet ? i / frames : u);
      rig.update(sceneModel, sheet ? i / frames : u);
      renderer.render(scene, square);
      ctx.drawImage(canvas, (i % cols) * side, Math.floor(i / cols) * side);
      if (i % 6 === 0) {
        $("progress").textContent = i + 1 + " / " + frames;
        await new Promise((r) => setTimeout(r, 0));
      }
    }
    const blob = await new Promise((resolve) =>
      out.toBlob(resolve, "image/png"),
    );
    if (!blob) throw Error("PNG encode failed");
    save(sheet ? "sheet.png" : "frame.png", blob);
  } finally {
    scene.background = bg;
    rig.floor.visible = true;
    grid.visible = show;
    guides.visible = showGuides;
    sceneModel.pose(u);
  }
}
$("portrait").onclick = () =>
  work(async () => {
    const w = Math.min(
        +$("pixels").value * 2,
        Math.floor(4096 * camera.aspect),
      ),
      h = Math.round(w / camera.aspect);
    const g = grid.visible,
      v = guides.visible,
      ratio = renderer.getPixelRatio();
    try {
      renderer.setPixelRatio(1);
      renderer.setSize(w, h, false);
      grid.visible = guides.visible = false;
      sceneModel.pose(u);
      rig.update(sceneModel, u);
      if (d.look === "classic" || d.bloom > 1.5) {
        composer.setPixelRatio(1);
        composer.setSize(w, h);
        composer.render();
      } else renderer.render(scene, camera);
      const png = await new Promise((resolve) =>
        canvas.toBlob(resolve, "image/png"),
      );
      if (!png) throw Error("PNG encoding");
      save("studio.png", png);
    } finally {
      grid.visible = g;
      guides.visible = v;
      renderer.setPixelRatio(ratio);
      resize();
    }
  });
$("still").onclick = () => work(() => raster(false));
$("atlas").onclick = () => work(() => raster(true));
function tick(time) {
  requestAnimationFrame(tick);
  const dt = Math.min(0.1, (time - prevTime) / 1000);
  prevTime = time;
  if (exporting || !canvas.clientWidth) return;
  if (playing) u = (u + dt / d.duration) % 1;
  orbit.update();
  sceneModel.pose(u);
  guidePose(d, u);
  rig.update(sceneModel, u);
  if (d.look === "classic" || d.bloom > 1.5) composer.render();
  else renderer.render(scene, camera);
  $("scrub").value = 1000 * u;
  $("clock").textContent =
    (d.duration * u).toFixed(2) + " / " + d.duration.toFixed(2) + " s";
  $("play").textContent = playing ? "Ⅱ" : "▶";
  $("tracks").style.setProperty("--time", 100 * u + "%");
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.tagName === "INPUT") e.target.blur();
});
$("look").onchange = () =>
  replace({ ...d, look: $("look").value }, active, false);
replace(d);
requestAnimationFrame(tick);
window.effectIO = {
  get: () => d,
  put: (value) => {
    validate(value);
    if (!replace(value)) throw Error("Load failed");
  },
  pose: (v) => {
    playing = false;
    u = v;
  },
};

import { bake } from "./bake.mjs";
$("bake").onclick = () => work(() => save("effect-unity.json", bake(d)));

$("filmOpen").onclick = () => {
  playing = false;
  $("filmInfo").textContent =
    t("시점 ", "Time ") +
    (d.duration * u).toFixed(2) +
    " s · 4K PBR · OpenVDB · 16-bit PNG";
  $("filmStatus").textContent = "";
  $("cinema").showModal();
};
$("filmClose").onclick = () => $("cinema").close();
$("filmSave").onclick = () => {
  const ior = $("filmIOR").valueAsNumber;
  if (!Number.isFinite(ior) || ior < 1 || ior > 2) {
    $("filmStatus").textContent = t("굴절률 1–2", "IOR 1–2");
    return;
  }
  const settings = {
    width: +$("filmWidth").value,
    samples: +$("filmSamples").value,
    grid: +$("filmGrid").value,
    fluid: $("filmFluid").value,
    ior,
    time: u,
  };
  if ($("filmCamera").value === "current")
    settings.camera = {
      eye: camera.position.toArray(),
      target: orbit.target.toArray(),
      fov: camera.fov,
    };
  save("shot.film.json", { format: "skillflare-film-1", recipe: d, settings });
  $("filmStatus").textContent = t(
    " 저장 후 Render.cmd에서 여세요.",
    " Open in Render.cmd.",
  );
};
