"use strict";
const $ = (id) => document.getElementById(id),
  el = (tag, text, cls) => {
    const n = document.createElement(tag);
    if (text != null) n.textContent = text;
    if (cls) n.className = cls;
    return n;
  };
const dialog = document.querySelector("dialog"),
  aside = document.querySelector("aside"),
  items = Studio.registry;
let en = !navigator.language.startsWith("ko"),
  project = { version: 1, name: "Eclipse", inputs: {} },
  active = "",
  seq = 0,
  lastProject = null,
  busy = false;
const frames = new Map(),
  pending = new Map(),
  tr = (a, b) => (en ? b : a),
  meta = (p) => items.find((x) => x.p === p),
  small = () => matchMedia("(max-width:900px)").matches;
const button = (s, fn) => {
  const b = el("button", s);
  b.onclick = () => task(fn);
  return b;
};
function notice(text = "") {
  $("message").hidden = !text;
  $("message").textContent = text;
}
async function task(fn) {
  if (busy) return;
  busy = true;
  notice();
  try {
    await fn();
  } catch (e) {
    notice(e.message);
    if (dialog.open) dialog.close();
  } finally {
    busy = false;
  }
}
function save(value, name) {
  const a = el("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(value, null, 2)], { type: "application/json" }),
  );
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function modal(title) {
  $("heading").textContent = title;
  $("body").replaceChildren();
  $("actions").replaceChildren();
  if (!dialog.open) dialog.showModal();
  return $("body");
}
addEventListener("message", (ev) => {
  const m = ev.data,
    f = frames.get(m?.studio);
  if (!f || f.frame.contentWindow !== ev.source) return;
  if (m.ready) {
    f.ready();
    return;
  }
  const pair = pending.get(m.id);
  if (pair && pair.f === f) {
    clearTimeout(pair.timer);
    pending.delete(m.id);
    if (m.error) pair.reject(Error(m.studio + " · " + m.error));
    else pair.resolve(m.value);
  }
});
function request(p, op, payload) {
  const f = frames.get(p),
    id = ++seq;
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      pending.delete(id);
      reject(Error(p + " · " + op + " timed out"));
    }, 15000);
    pending.set(id, { resolve, reject, f, timer });
    f.frame.contentWindow.postMessage({ studio: p, id, op, payload }, "*");
  });
}
function remove(p) {
  frames.get(p)?.frame.remove();
  frames.delete(p);
}
async function prepare(p) {
  if (frames.has(p)) return;
  if (!meta(p)) throw Error("Unknown tool");
  const frame = el("iframe");
  frame.hidden = true;
  frame.title = p;
  frame.src = "tools/" + p + "/index.html";
  try {
    await new Promise((resolve, reject) => {
      const timer = setTimeout(
        () => reject(Error(p + " · editor did not initialize")),
        12000,
      );
      frames.set(p, {
        frame,
        ready: () => {
          clearTimeout(timer);
          resolve();
        },
      });
      $("panels").append(frame);
    });
    const f = frames.get(p);
    f.original = JSON.stringify(await request(p, "get"));
    if (project.inputs[p]) await request(p, "put", project.inputs[p]);
  } catch (e) {
    remove(p);
    throw e;
  }
}
async function capture(p, explicit = false) {
  if (!frames.has(p)) return;
  const value = await request(p, "get");
  if (
    explicit ||
    project.inputs[p] ||
    JSON.stringify(value) !== frames.get(p).original
  ) {
    Studio.check(p, value);
    project.inputs[p] = value;
  }
}
async function collect() {
  for (const p of frames.keys()) await capture(p);
  project.name = $("name").value.trim() || "Untitled";
  Studio.validate(project);
}
function nav() {
  $("tools").replaceChildren();
  const query = $("search").value.toLowerCase().trim();
  const labels = tr(
    ["제작", "전투 분석", "밸런스", "품질 검사"],
    ["Create", "Combat", "Balance", "Quality"],
  );
  for (const [g, label] of labels.entries()) {
    const matches = items.filter(
      (a) =>
        a.group === g && (a.title + a.p + a.ko).toLowerCase().includes(query),
    );
    if (matches.length) $("tools").append(el("small", label));
    for (const a of matches) {
      const b = button(a.title, () => openTool(a.p));
      b.dataset.tool = a.p;
      b.prepend(el("i", String(items.indexOf(a)).padStart(2, "0")));
      b.classList.toggle("active", active === a.p);
      b.classList.toggle("filled", !!project.inputs[a.p]);
      b.title = a.ko;
      $("tools").append(b);
    }
  }
  $("home").classList.toggle("active", !active);
}
function display() {
  nav();
  $("homePanel").hidden = !!active;
  $("panels").hidden = !active;
  for (const [p, f] of frames) f.frame.hidden = p !== active;
  $("where").textContent = active
    ? meta(active).title +
      " · " +
      (project.inputs[active]
        ? tr("프로젝트", "Project")
        : tr("예제", "Sample"))
    : tr("워크스페이스", "Workspace");
  $("take").hidden = !active;
  $("send").classList.toggle("push", !active);
  $("bake").hidden = active !== "SkillFlare";
  $("take").textContent =
    active && project.inputs[active]
      ? tr("입력 반영", "Capture")
      : tr("프로젝트에 추가", "Include");
  if (!active) overview();
}
async function openTool(p) {
  if (active) await capture(active);
  if (p) await prepare(p);
  active = p;
  if (dialog.open) dialog.close();
  if (small()) aside.hidden = true;
  display();
}
function overview() {
  const summary = Studio.batch(project);
  $("included").textContent =
    tr("프로젝트 도구", "Project tools") +
    " · " +
    summary.rows.length +
    " / " +
    items.length;
  $("summary").replaceChildren();
  const rows = summary.rows.length
    ? summary.rows
    : items.map((a) => ({ tool: a.p, status: "sample" }));
  for (const row of rows) {
    const a = meta(row.tool),
      b = button("", () => openTool(a.p));
    b.className = "tile";
    b.append(
      el(
        "em",
        row.status.toUpperCase(),
        ["review", "loop", "failed", "needs_image", "inconclusive"].includes(
          row.status,
        )
          ? "review"
          : "",
      ),
      el("small", "S / " + String(items.indexOf(a)).padStart(2, "0")),
      el("strong", a.title),
      el("span", en ? a.p : a.ko),
    );
    $("summary").append(b);
  }
  $("restore").disabled = !lastProject;
}
function replaceProject(next) {
  Studio.validate(next);
  lastProject = project;
  for (const p of [...frames.keys()]) remove(p);
  project = next;
  active = "";
  $("name").value = next.name;
  display();
}
async function flow() {
  await collect();
  const catalog = project.inputs.SkillForgeAI;
  if (!catalog) {
    await openTool("SkillForgeAI");
    notice(
      tr(
        "설계서를 편집한 후 ‘프로젝트에 추가’를 누르세요.",
        "Include the catalog before routing.",
      ),
    );
    return;
  }
  const box = modal(tr("설계서 전달", "Route from SkillForge AI"));
  const select = el("select");
  catalog.skills.forEach((s) =>
    select.add(new Option(s.name + " · " + s.id, s.id)),
  );
  const list = el("div");
  box.append(
    el(
      "p",
      tr(
        "효과와 판정은 선택한 스킬을 사용합니다. 나머지는 전체 목록에서 변환합니다. 기존 입력을 선택하면 교체됩니다.",
        "The selected skill drives VFX and Judge. Other tools use the full catalog. Checked existing inputs will be replaced.",
      ),
    ),
    select,
    list,
  );
  let derived;
  function rebuild() {
    const baseline = lastProject?.inputs?.SkillForgeAI;
    derived = Studio.derive(catalog, select.value, baseline);
    list.replaceChildren();
    for (const p of Object.keys(derived.inputs)) {
      if (p === "SkillForgeAI") continue;
      const row = el("label"),
        c = el("input");
      c.type = "checkbox";
      c.value = p;
      c.checked = !project.inputs[p];
      row.append(
        c,
        document.createTextNode(
          meta(p).title +
            "   ·   " +
            (project.inputs[p]
              ? tr("기존 입력 교체", "Replace existing")
              : tr("새 입력", "New input")),
        ),
      );
      list.append(row);
    }
    for (const a of derived.skipped)
      list.append(el("p", a.tool + " · " + a.error));
    list.append(
      el(
        "p",
        tr(
          "판정·경직·진화 비용·전투 조건은 초안입니다. 실제 기록을 확인하세요.",
          "Review hitbox, stun, progression and encounter assumptions.",
        ),
      ),
    );
  }
  select.onchange = rebuild;
  rebuild();
  $("actions").append(
    button(tr("전달 적용", "Route selected"), async () => {
      const keys = [...list.querySelectorAll(":checked")].map((c) => c.value);
      if (!keys.length)
        throw Error(
          tr("전달할 도구를 선택하세요.", "Select at least one tool."),
        );
      const n = structuredClone(project);
      for (const p of keys) n.inputs[p] = derived.inputs[p];
      Studio.validate(n);
      for (const p of keys) remove(p);
      lastProject = project;
      project = n;
      active = "";
      dialog.close();
      display();
    }),
  );
}
async function inspect() {
  await collect();
  const report = Studio.batch(project);
  const body = modal(tr("프로젝트 일괄 검사", "Batch report"));
  body.append(
    el(
      "p",
      tr(
        "포함한 입력만 검사합니다. 이미지와 실측 기록이 없으면 실제 게임 검증으로 볼 수 없습니다.",
        "Only included inputs are checked. A recipe or draft does not prove in-game behavior.",
      ),
    ),
  );
  if (!report.rows.length)
    body.append(
      el(
        "p",
        tr(
          "편집기에서 ‘프로젝트에 추가’를 누르세요.",
          "Include an input from an editor first.",
        ),
      ),
    );
  for (const row of report.rows) {
    const b = button(meta(row.tool).title, async () => {
      const result = Studio.check(row.tool, project.inputs[row.tool]);
      const target = modal(meta(row.tool).title);
      target.append(el("pre", JSON.stringify(result, null, 2).slice(0, 50000)));
      $("actions").append(
        button(tr("편집기로", "Editor"), () => openTool(row.tool)),
        button("JSON ↓", () => save(result, row.tool + "-report.json")),
        button(tr("목록에서 제외", "Exclude input"), () => {
          lastProject = structuredClone(project);
          delete project.inputs[row.tool];
          remove(row.tool);
          active = "";
          dialog.close();
          display();
        }),
      );
    });
    b.append(el("span", row.status.toUpperCase() + "  ·  " + row.count));
    body.append(b);
  }
  $("actions").append(
    button("JSON ↓", () => save(report, "studio-report.json")),
  );
}
async function bake() {
  const box = modal(tr("시트 전달", "Route sprite sheet"));
  box.append(
    el(
      "p",
      tr(
        "현재 효과에서 PNG 시트를 만들고 선택한 편집기에 표시합니다. 그림은 현재 세션에서만 유지됩니다.",
        "Render the current recipe into a temporary sheet for the selected editor. Images are session-only.",
      ),
    ),
  );
  for (const p of ["SkillJudge", "SkillReadability"])
    box.append(
      button(meta(p).title, async () => {
        await capture("SkillFlare", true);
        const sheet = await request("SkillFlare", "sheet");
        await prepare(p);
        const result = await request(p, "attach", sheet);
        await openTool(p);
        if (result)
          notice(
            "Peak · " +
              result.peakScreen.screenPct.toFixed(2) +
              "%   /   Focus · " +
              result.peakFocus.focusPct.toFixed(2) +
              "%",
          );
      }),
    );
}
function labels() {
  document.documentElement.lang = en ? "en" : "ko";
  for (const [id, words] of Object.entries({
    lang: ["EN", "한국어"],
    load: ["열기", "Open"],
    save: ["프로젝트 저장", "Save project"],
    home: ["⌂  프로젝트 홈", "⌂  Project home"],
    intro: ["스킬 하나로 시작하세요", "Start with one skill"],
    desc: [
      "설계서를 여러 도구에 전달하고 검사 결과를 한곳에서 확인하세요.",
      "Route one catalog into multiple editors and inspect results in one place.",
    ],
    begin: ["설계서 편집", "Edit catalog"],
    flow: ["도구로 전달", "Route inputs"],
    send: ["설계서 전달", "Route catalog"],
    inspect: ["일괄 검사", "Run checks"],
    bake: ["시트 전달", "Send sheet"],
    new: ["새 프로젝트", "New project"],
    restore: ["이전 상태", "Restore previous"],
    note: [
      "편집기에서 변경을 적용한 뒤 프로젝트를 저장하세요. 프로젝트에는 JSON 입력만 포함되며 PNG·WAV와 세션별 미리보기는 별도로 보관하세요.",
      "Apply editor changes before saving. Project files store JSON inputs only. Keep PNG, WAV and other session assets separately.",
    ],
  }))
    $(id).textContent = tr(...words);
  $("search").placeholder = tr("도구 검색", "Search tools");
  display();
}
$("close").onclick = () => dialog.close();
$("toggle").onclick = () => (aside.hidden = !aside.hidden);
$("lang").onclick = () => {
  en = !en;
  labels();
};
$("home").onclick = () => task(() => openTool(""));
$("search").oninput = nav;
$("begin").onclick = () => task(() => openTool("SkillForgeAI"));
$("take").onclick = () =>
  task(async () => {
    await capture(active, true);
    display();
    notice(
      tr(
        "입력을 프로젝트에 반영했습니다. 파일로 남기려면 프로젝트 저장을 누르세요.",
        "Included. Save the project to keep a file.",
      ),
    );
  });
$("flow").onclick = $("send").onclick = () => task(flow);
$("inspect").onclick = () => task(inspect);
$("bake").onclick = () => task(bake);
$("restore").onclick = () =>
  task(async () => {
    await collect();
    if (lastProject) replaceProject(lastProject);
  });
$("new").onclick = () =>
  task(async () => {
    await collect();
    replaceProject({ version: 1, name: "Untitled", inputs: {} });
  });
$("save").onclick = () =>
  task(async () => {
    await collect();
    save(project, "skillstudio.json");
    display();
  });
$("load").onclick = () => {
  const f = el("input");
  f.type = "file";
  f.accept = ".json";
  f.onchange = () =>
    task(async () => {
      if (!f.files[0]) return;
      await collect();
      const obj = JSON.parse((await f.files[0].text()).replace(/^\uFEFF/, ""));
      if (obj.skills && obj.rotations)
        replaceProject({
          version: 1,
          name: f.files[0].name,
          inputs: { SkillForgeAI: obj },
        });
      else replaceProject(obj);
    });
  f.click();
};
$("message").onclick = () => notice();
$("name").onchange = () => {
  project.name = $("name").value.trim() || "Untitled";
  $("name").value = project.name;
};
const ctx = document.querySelector("canvas").getContext("2d");
ctx.translate(260, 180);
for (let i = 0; i < 3; i++) {
  ctx.strokeStyle = ["#79edcf", "#728fff", "#7ccade"][i];
  ctx.lineWidth = 1.5;
  for (let j = 0; j < 8; j++) {
    ctx.rotate(Math.PI / 4);
    ctx.beginPath();
    ctx.ellipse(35, 0, 96 + i * 12, 25 + 8 * i, 0.22 * i, 0, Math.PI * 2);
    ctx.stroke();
  }
}
ctx.fillStyle = "#95ffdc";
ctx.shadowColor = "#6cffe3";
ctx.shadowBlur = 25;
ctx.beginPath();
ctx.arc(0, 0, 19, 0, Math.PI * 2);
ctx.fill();
aside.hidden = small();
$("name").value = project.name;
labels();
