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
    headline: ["스킬 진화 트리", "Evolution tree"],
    title: ["선행 조건과 융합", "Requirements & fusion"],
    heading: ["해금 계획", "Unlock plans"],
    special: ["트리 생성", "Generate tree"],
    add: ["+ 노드", "+ Node"],
  };
}
function panel(n, r) {
  stats([
    [t("단계", "Tiers"), r.tiers],
    [t("융합", "Fusions"), r.nodes.filter((m) => m.fusion).length],
    [
      t("즉시 해금", "Ready"),
      r.nodes.filter((m) => m.status === "ready").length,
    ],
  ]);
  const tiers = Array.from({ length: r.tiers }, (_, i) =>
      r.nodes.filter((a) => a.tier === i),
    ),
    w = Math.max(620, r.tiers * 180),
    h = Math.max(270, Math.max(...tiers.map((a) => a.length)) * 85);
  const draw = chart(w, h),
    pos = new Map();
  $("plot").firstChild.style.minWidth = w + "px";
  tiers.forEach((list, i) =>
    list.forEach((a, j) =>
      pos.set(a.id, [
        (w * (i + 0.5)) / tiers.length,
        (h * (j + 1)) / (list.length + 1),
      ]),
    ),
  );
  data.nodes.forEach((a) =>
    a.requires.forEach((id) => {
      const [x, y] = pos.get(id),
        [u, v] = pos.get(a.id);
      draw("path", {
        d:
          "M" +
          x +
          " " +
          y +
          " C" +
          (x + u) / 2 +
          " " +
          y +
          " " +
          (x + u) / 2 +
          " " +
          v +
          " " +
          u +
          " " +
          v,
        stroke: a.requires.length > 1 ? "var(--accent)" : "#608ec2",
        "stroke-width": 2,
        fill: "none",
      });
    }),
  );
  data.nodes.forEach((a, i) =>
    nodeShape(draw, ...pos.get(a.id), a.id, sel === i, i),
  );
  const m = r.nodes.find((v) => v.id === data.nodes[sel].id);
  $("why").textContent =
    t("경로 ", "Plan ") +
    (m.plan.join(" → ") || "✓") +
    t("  /  총 비용 ", "  /  Cost ") +
    m.total +
    t("  /  부족 ", "  /  Shortfall ") +
    m.shortfall +
    "  /  Lv." +
    m.level;
  data.nodes.forEach((a, i) => {
    const item = r.nodes.find((v) => v.id === a.id);
    entry(
      i,
      a.name,
      item.total + " pts",
      en
        ? item.status
        : {
            level: "레벨 부족",
            ready: "해금 가능",
            owned: "보유",
            reachable: "경로 가능",
            budget: "예산 부족",
          }[item.status],
    );
  });
  menu(n.nodes.map((a) => a.id + " · " + a.name));
  const a = edit(
      n.nodes[sel],
      ["name", "level", "cost", "requires"],
      t(["이름", "요구 레벨", "비용", "선행 ID · 쉼표 구분"], []),
    ),
    b = edit(
      n,
      ["level", "budget", "owned"],
      t(
        ["플레이어 레벨", "포인트", "보유 ID · 쉼표 구분"],
        ["Player level", "Budget", "Owned IDs"],
      ),
    );
  $("help").textContent = t(
    "모든 선행 노드가 필요합니다. 공통 경로의 비용은 한 번만 더합니다.",
    "Every prerequisite is required. Shared ancestors count once.",
  );
  return () => {
    a();
    b();
  };
}
$("special").onclick = () =>
  modal(
    $("special").textContent,
    t(
      "SkillForge 설계서 또는 아래 목록에서 새 트리를 만듭니다. 기존 연결은 교체됩니다.",
      "Generate a replacement tree from a Forge catalog or list. Existing links are replaced.",
    ),
    {
      width: 2,
      fusion: true,
      skills: data.nodes.map(({ id, name }) => ({ id, name })),
    },
    (s) => commit(api.generate(s), 0),
  );
$("add").onclick = () =>
  modal(
    $("add").textContent,
    "",
    {
      id: "new_node",
      name: "New Node",
      level: data.nodes[sel].level + 1,
      cost: 1,
      requires: [data.nodes[sel].id],
    },
    (s) => commit({ ...data, nodes: [...data.nodes, s] }, data.nodes.length),
  );
render();
