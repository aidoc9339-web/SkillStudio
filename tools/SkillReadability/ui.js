"use strict";
const $ = (id) => document.getElementById(id),
  el = (tag, text, cls) => {
    const e = document.createElement(tag);
    if (text !== undefined) e.textContent = text;
    if (cls) e.className = cls;
    return e;
  };
let en = !navigator.language.startsWith("ko"),
  data = structuredClone(demo),
  result,
  previous,
  sel = 0,
  files,
  dirty = false;
const t = (a, b) => (en ? b : a),
  fmt = (x) => Number(x.toFixed(2)).toLocaleString("en-US"),
  pretty = (value) => JSON.stringify(value, null, 2);
function action(fn) {
  try {
    $("error").textContent = "";
    fn();
  } catch (e) {
    $("error").textContent = e.message;
  }
}
function canLeave() {
  return (
    !dirty || confirm(t("적용 전 변경을 버릴까요?", "Discard unapplied edits?"))
  );
}
function checkSaved() {
  if (dirty) throw Error(t("변경을 먼저 적용하세요.", "Apply edits first."));
}
function choose(ext, fn) {
  const f = el("input");
  f.type = "file";
  f.accept = ext;
  f.onchange = async () => {
    try {
      if (f.files[0]) await fn(f.files[0]);
    } catch (e) {
      $("error").textContent = e.message;
    }
  };
  f.click();
}
function download(name, value) {
  checkSaved();
  const a = el("a");
  a.href = URL.createObjectURL(
    new Blob([typeof value === "string" ? value : pretty(value)]),
  );
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function stats(items) {
  $("stats").replaceChildren(
    ...items.map(([k, v]) => {
      const e = el("div", undefined, "stat");
      e.append(el("b", v), el("span", k));
      return e;
    }),
  );
}
function entry(index, ...values) {
  const b = el("button", undefined, "entry" + (sel === index ? " active" : ""));
  b.append(...values.map((v) => el("span", v)));
  b.onclick = () => pick(index);
  $("list").append(b);
}
function pick(i) {
  if (canLeave()) {
    sel = i;
    render();
  } else $("picker").value = sel;
}
function edit(obj, keys, labels) {
  const getters = [];
  keys.forEach((key, i) => {
    const value = obj[key],
      label = el("label", labels[i] || key, Array.isArray(value) ? "full" : "");
    const choices =
      key === "mode"
        ? ["overlay", "difference"]
        : key === "effect"
          ? schema.properties.skills.items.properties.effect.enum
          : null;
    const input = el(choices ? "select" : "input");
    if (choices) for (const c of choices) input.add(new Option(c, c));
    else if (typeof value === "number") {
      input.type = "number";
      input.step = "any";
    } else if (typeof value === "boolean") {
      input.type = "checkbox";
      input.checked = value;
    } else if (key === "color") input.type = "color";
    input.value = Array.isArray(value) ? value.join(", ") : value;
    input.oninput = () => (dirty = true);
    label.append(input);
    $("props").append(label);
    getters.push(() => {
      obj[key] = Array.isArray(value)
        ? input.value
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
        : typeof value === "number"
          ? input.valueAsNumber
          : typeof value === "boolean"
            ? input.checked
            : input.value.trim();
    });
  });
  return () => getters.forEach((g) => g());
}
function menu(options) {
  $("picker").hidden = !options.length;
  $("picker").replaceChildren(...options.map((v, i) => new Option(v, i)));
  $("picker").value = sel;
}
function modal(title, tip, value, fn) {
  if (!canLeave()) return;
  $("caption").textContent = title;
  $("tip").textContent = tip;
  $("editor").value = pretty(value);
  $("alert").textContent = "";
  $("accept").onclick = () => {
    try {
      fn(JSON.parse($("editor").value));
      $("modal").close();
    } catch (e) {
      $("alert").textContent = e.message;
    }
  };
  $("modal").showModal();
}
function commit(next, index = sel) {
  const r = analyze(next);
  previous = { data, sel };
  data = next;
  sel = index;
  dirty = false;
  render(r);
}
function render(r = analyze(data)) {
  result = r;
  dirty = false;
  $("error").textContent = "";
  const labels = {
    lang: ["EN", "한국어"],
    open: ["JSON 열기", "Open JSON"],
    save: ["설정 저장", "Save input"],
    undo: ["되돌리기", "Undo"],
    reset: ["예제", "Demo"],
    json: ["JSON 편집", "Edit JSON"],
    settings: ["설정", "Settings"],
    apply: ["변경 적용", "Apply"],
    cancel: ["취소", "Cancel"],
    accept: ["적용", "Apply"],
    report: ["보고서 ↓", "Report ↓"],
    view: ["결과 자세히", "Inspect report"],
    export: ["내보내기", "Export"],
    ...locale(),
  };
  for (const [id, pair] of Object.entries(labels))
    $(id).textContent = t(...pair);
  document.documentElement.lang = en ? "en" : "ko";
  $("undo").disabled = !previous;
  for (const id of ["props", "plot", "list", "range", "media"])
    $(id).replaceChildren();
  $("status").textContent = r.status.toUpperCase();
  $("log").textContent = pretty(r);
  const next = structuredClone(data),
    apply = panel(next, r);
  $("apply").onclick = () =>
    action(() => {
      apply();
      commit(next);
    });
  files = outputs();
  $("target").replaceChildren(
    ...Object.keys(files).map((k) => new Option(k, k)),
  );
}
$("picker").onchange = (e) => pick(+e.target.value);
$("lang").onclick = () => {
  if (canLeave()) {
    en = !en;
    render();
  }
};
$("undo").onclick = () =>
  action(() => {
    if (previous && canLeave()) {
      const old = previous;
      commit(old.data, old.sel);
      previous = null;
      $("undo").disabled = true;
    }
  });
$("open").onclick = () => {
  if (canLeave())
    choose(".json", async (f) =>
      commit(JSON.parse((await f.text()).replace(/^\uFEFF/, "")), 0),
    );
};
$("reset").onclick = () => {
  if (canLeave()) resetDemo();
};
$("save").onclick = () => action(() => download("input.json", data));
$("report").onclick = () => action(() => download("review.json", result));
$("download").onclick = () =>
  action(() => {
    const key = $("target").value;
    download(key.split("/").pop(), files[key]);
  });
$("json").onclick = () =>
  modal(
    $("json").textContent,
    t(
      "전체 입력을 편집합니다. 적용 전에 검증합니다.",
      "Edit the entire input. Changes are validated before applying.",
    ),
    data,
    (v) => commit(v, 0),
  );
$("cancel").onclick = () => $("modal").close();
let image = api.synthetic(),
  clean = null,
  frame = 0,
  source = "Demo";
const analyze = (d) => api.run(d, image, clean),
  outputs = () => api.compile(data, image, clean);
function resetDemo() {
  image = api.synthetic();
  clean = null;
  source = "Demo";
  frame = 0;
  commit(structuredClone(demo), 0);
  previous = null;
  $("undo").disabled = true;
}
function locale() {
  return {
    headline: ["이펙트 시인성 검사", "Effect visibility"],
    title: ["프레임과 관심 영역", "Frame & focus area"],
    heading: ["프레임별 검사", "Frame checks"],
    special: ["효과 PNG", "Effect PNG"],
    add: ["비교 원본 PNG", "Clean PNG"],
  };
}
function attach(isClean) {
  if (!canLeave()) return;
  choose(".png", async (file) => {
    if (file.size > 33554432) throw Error("32 MiB limit");
    const bitmap = await createImageBitmap(file);
    const { width, height } = bitmap;
    assert(width * height <= 16777216, "16 megapixel limit");
    const c = el("canvas");
    c.width = width;
    c.height = height;
    const ctx = c.getContext("2d");
    ctx.drawImage(bitmap, 0, 0);
    bitmap.close();
    const pixels = ctx.getImageData(0, 0, width, height);
    if (isClean) {
      if (data.mode === "difference") api.run(data, image, pixels);
      clean = pixels; if(window.pendingConfig?.mode==="difference"){commit(window.pendingConfig,0);window.pendingConfig=null;return;}
      $("media").textContent =
        t(
          "원본 설정됨 · difference 모드를 적용하세요. ",
          "Clean loaded · apply difference mode. ",
        ) + file.name;
      if (data.mode === "difference") render();
      return;
    }
    const prev = image;
    image = pixels;
    clean = null;
    try {
      const candidate = window.pendingConfig ? {...window.pendingConfig,mode:"overlay"} : {
        ...data,
        columns: 1,
        rows: 1,
        frames: 1,
        mode: "overlay",
      };
      analyze(candidate);
      source = file.name;
      frame = 0;
      commit(candidate); if(window.pendingConfig?.mode==="overlay")window.pendingConfig=null;
      previous = null;
      $("undo").disabled = true;
    } catch (e) {
      image = prev;
      throw e;
    }
  });
}
$("special").onclick = () => attach(false);
$("add").onclick = () => attach(true);
function panel(n, r) {
  const { width, height } = r,
    f = data.focus;
  frame = Math.min(frame, data.frames - 1);
  sel = frame;
  $("media").textContent = source + (clean ? " · Clean ✓" : "");
  stats([
    [t("최대 화면 비율", "Peak screen"), fmt(r.peakScreen.screenPct) + "%"],
    [t("최대 관심 영역", "Peak focus"), fmt(r.peakFocus.focusPct) + "%"],
    [t("연속 초과", "Longest run"), r.longestRun],
  ]);
  const c = el("canvas");
  c.width = width;
  c.height = height;
  const ctx = c.getContext("2d");
  ctx.putImageData(
    new ImageData(
      image.data instanceof Uint8ClampedArray
        ? image.data
        : new Uint8ClampedArray(image.data),
      image.width,
      image.height,
    ),
    -(frame % data.columns) * width,
    -Math.floor(frame / data.columns) * height,
  );
  ctx.strokeStyle = "#71fff5";
  ctx.lineWidth = Math.max(1, width / 360);
  ctx.strokeRect(
    (width * f.x) / 100,
    (height * f.y) / 100,
    (width * f.w) / 100,
    (height * f.h) / 100,
  );
  $("plot").append(c);
  const slider = el("input");
  slider.type = "range";
  slider.min = 1;
  slider.max = data.frames;
  slider.value = frame + 1;
  slider.disabled = data.frames === 1;
  slider.onchange = () => show(+slider.value - 1);
  $("range").append(slider);
  const show = (i) => {
    if (canLeave()) {
      frame = i;
      render(result);
    }
  };
  $("why").textContent =
    "Frame " +
    (frame + 1) +
    " / " +
    data.frames +
    " · " +
    fmt(r.frames[frame].screenPct) +
    "% / " +
    fmt(r.frames[frame].focusPct) +
    "%\n" +
    (r.warnings.join(" ") ||
      t(
        "청록색 영역은 관심 영역입니다. 실제 판독 가능 여부는 화면을 확인하세요.",
        "Cyan marks the focus area. Inspect the image for actual visibility.",
      ));
  for (const row of r.frames) {
    entry(
      row.frame - 1,
      "#" + row.frame,
      fmt(row.screenPct) + "% / " + fmt(row.focusPct) + "%",
      row.over ? "REVIEW" : "OK",
    );
    $("list").lastChild.onclick = () => show(row.frame - 1);
  }
  menu([]);
  const a = edit(
    n,
    [
      "mode",
      "threshold",
      "columns",
      "rows",
      "frames",
      "screenLimit",
      "focusLimit",
    ],
    t(
      [
        "검사 모드",
        "픽셀 기준 1–255",
        "열",
        "행",
        "프레임 수",
        "화면 한도 %",
        "관심 영역 한도 %",
      ],
      [],
    ),
  );
  const b = edit(
    n.focus,
    ["x", "y", "w", "h"],
    t(
      ["영역 X %", "영역 Y %", "너비 %", "높이 %"],
      ["Focus X %", "Focus Y %", "Width %", "Height %"],
    ),
  );
  $("help").textContent = t(
    "overlay는 투명 PNG의 알파를 측정합니다. difference는 같은 크기의 불투명 효과 화면과 원본을 비교합니다. 효과를 먼저 열고 원본을 추가하세요.",
    "Overlay measures alpha. For difference load an opaque effect PNG, then a matching clean PNG. Apply difference mode.",
  );
  return () => {
    a();
    b();
  };
}
render();

