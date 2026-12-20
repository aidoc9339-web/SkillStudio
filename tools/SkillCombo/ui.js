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
function chart(width, height) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 " + width + " " + height);
  $("plot").append(svg);
  return (tag, attrs, text) => {
    const e = document.createElementNS(svg.namespaceURI, tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    if (text !== undefined) e.textContent = text;
    svg.append(e);
    return e;
  };
}
const analyze = (d) => api.run(d),
  outputs = () => api.compile(data),
  resetDemo = () => commit(structuredClone(demo), 0);
function nodeShape(draw, x, y, text, active, index) {
  const rect = draw("rect", {
    x: x - 65,
    y: y - 21,
    width: 130,
    height: 42,
    rx: 10,
    fill: active ? "var(--accent)" : "#1b2c40",
    stroke: active ? "var(--accent)" : "#435675",
  });
  const label = draw(
    "text",
    {
      x,
      y: y + 5,
      "text-anchor": "middle",
      fill: active ? "#0a1220" : "#f2f6ff",
      "font-size": 14,
    },
    text.length > 15 ? text.slice(0, 13) + "…" : text,
  );
  for (const e of [rect, label]) {
    e.style.cursor = "pointer";
    e.onclick = () => pick(index);
  }
}
function locale() {
  return {
    headline: ["콤보 분석", "Combo analysis"],
    title: ["연계 경로", "Transitions"],
    heading: ["연계 규칙", "Link rules"],
    special: ["자원 · 시작점", "Resources"],
    add: ["+ 연결", "+ Link"],
  };
}
function panel(n, r) {
  const seen = r.loop?.cycle || r.sample;
  stats([
    [t("탐색 상태", "States"), r.states],
    [t("반복 주기", "Period"), r.loop ? r.loop.periodMs + " ms" : "—"],
    [t("연계 수", "Links"), data.links.length],
  ]);
  const draw = chart(650, 262);
  const path = seen.slice(0, 4);
  if (!path.length)
    draw("text", { x: 35, y: 130, fill: "white" }, "No affordable starter");
  path.forEach((s, i) => {
    const x = 86 + i * 159;
    if (i)
      draw(
        "text",
        { x: x - 91, y: 119, fill: "var(--accent)", "font-size": 22 },
        "→",
      );
    nodeShape(
      draw,
      x,
      112,
      s.id,
      i === 0 || i === seen.length - 1,
      data.skills.findIndex((a) => a.id === s.id),
    );
    draw(
      "text",
      { x, y: 70, "text-anchor": "middle", fill: "#b8cae2" },
      s.ms + " ms",
    );
    draw(
      "text",
      { x, y: 163, "text-anchor": "middle", fill: "#b8cae2" },
      fmt(s.mana) + " MP",
    );
  });
  draw(
    "text",
    { x: 25, y: 223, fill: "var(--accent)", "font-size": 17 },
    r.loop
      ? t("동일 상태 재진입", "State repeats")
      : r.status === "finite"
        ? t("표본 경로", "Sample path")
        : t("탐색 한도 도달", "Search limit reached"),
  );
  $("why").textContent =
    (r.loop
      ? t(
          "무한 연계 가능 · 설정된 규칙에서 같은 상태로 복귀합니다.",
          "Repeatable loop under the supplied rules.",
        )
      : r.status === "finite"
        ? t(
            "입력한 연계에 반복 상태가 없습니다.",
            "No repeat reachable under these rules.",
          )
        : t("한도 도달로 판정 보류", "Inconclusive due to limits")) +
    "\n" +
    t(
      "최대 4단계 표시 · 전체 경로는 보고서에 있습니다.",
      "Up to four steps shown. See the report for the full path.",
    );
  const count = n.skills.length;
  data.links.forEach((l, i) =>
    entry(
      i + count,
      "#" + i + " " + l.from + " → " + l.to,
      l.atMs + " ms",
      r.traversed.includes(i) ? t("통과", "Used") : t("미확인", "Unseen"),
    ),
  );
  menu([
    ...n.skills.map((s) => s.id + " · " + s.name),
    ...n.links.map((l, i) => "#" + i + " " + l.from + " → " + l.to),
  ]);
  $("help").textContent = t(
    "시전 후 atMs 시점에 다음 타격이 연결됩니다. 경직과 같거나 늦으면 끊깁니다. reset은 대상 쿨다운만 무시합니다.",
    "Transition at atMs must precede stun expiry. Reset bypasses only the destination cooldown.",
  );
  return sel < count
    ? edit(
        n.skills[sel],
        ["name", "cooldownMs", "stunMs", "cost", "gain"],
        t(["이름", "쿨다운 ms", "경직 ms", "소비", "획득"], []),
      )
    : edit(
        n.links[sel - count],
        ["from", "to", "atMs", "reset"],
        t(["시작 ID", "도착 ID", "연결 ms", "쿨다운 초기화"], []),
      );
}
$("special").onclick = () =>
  modal(
    $("special").textContent,
    "",
    { mana: data.mana, regenPerSec: data.regenPerSec, starters: data.starters },
    (s) => commit({ ...data, ...s }, 0),
  );
$("add").onclick = () =>
  modal(
    $("add").textContent,
    "",
    {
      from: data.skills[0].id,
      to: data.skills.at(-1).id,
      atMs: 100,
      reset: false,
    },
    (s) =>
      commit(
        { ...data, links: [...data.links, s] },
        data.skills.length + data.links.length,
      ),
  );
render();
