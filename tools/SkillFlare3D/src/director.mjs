import { spec, centre } from "./signatures.mjs";
import * as T from "three";
import { moves, themes, limits, events } from "./paths.mjs";
import { cast } from "./cast.mjs";
const $ = (id) => document.getElementById(id);
export const guides = new T.Group();
let enabled = false;
export function guidePose(d, time) {
  if (!d.cast) return;
  const p = centre(d.cast, time);
  for (const o of guides.children)
    if (o.userData.rest)
      o.position.copy(o.userData.rest).add(new T.Vector3(...p));
}
function draw(d) {
  for (const o of guides.children) {
    o.geometry.dispose();
    o.material.dispose();
  }
  guides.clear();
  guides.visible = enabled && !!d.cast;
  if (!d.cast) return;
  function part(geometry, x, y, z, color) {
    const obj = new T.Mesh(geometry, new T.MeshBasicMaterial({ color }));
    obj.position.set(x, y, z);
    guides.add(obj);
    return obj;
  }
  part(new T.CapsuleGeometry(0.23, 0.58), 0, 0.94, 0, 0x638099);
  part(new T.SphereGeometry(0.195), 0, 1.58, 0, 0xb5d5e5);
  for (const k of [-1, 1]) {
    part(new T.CapsuleGeometry(0.095, 0.47), k * 0.135, 0.34, 0, 0x48607a);
    part(
      new T.CapsuleGeometry(0.073, 0.38),
      k * 0.31,
      1,
      0,
      0x92abc0,
    ).rotation.z = k * 0.26;
  }
  part(
    new T.TorusGeometry(0.53, 0.026, 6, 56),
    0,
    0.035,
    0,
    0x43e8c9,
  ).rotation.x = Math.PI / 2;
  for (const o of guides.children) o.userData.rest = o.position.clone();
  for (const path of events(d)) {
    const geo = new T.BufferGeometry().setFromPoints(
      path.samples.map((p) => new T.Vector3(...p)),
    );
    const line = new T.Line(
      geo,
      new T.LineDashedMaterial({
        color: 0x729abe,
        transparent: true,
        opacity: 0.62,
        dashSize: 0.11,
        gapSize: 0.09,
      }),
    );
    line.computeLineDistances();
    guides.add(line);
    part(
      new T.TorusGeometry(0.26, 0.014, 5, 30),
      path.to[0],
      0.04,
      path.to[2],
      0xff9654,
    ).rotation.x = Math.PI / 2;
  }
}
const fields = [
  "shots",
  "range",
  "altitude",
  "radius",
  "angle",
  "heading",
  "delay",
];
export function director(d, t, apply, save, seek) {
  draw(d);
  const panel = $("director");
  const current = d.cast || cast({ mode: "fan" }).cast;
  panel.replaceChildren();
  function el(tag, txt) {
    const o = document.createElement(tag);
    o.textContent = txt || "";
    return o;
  }
  function select(id, items, key) {
    const field = el("select");
    field.id = id;
    field.setAttribute("aria-label", key);
    let group;
    for (const [v, ko, en] of items) {
      if (id === "mode" && (v === "loom" || v === "bolt")) {
        group = el("optgroup");
        group.label =
          v === "loom"
            ? t("연계 연출 · 14", "Sequences · 14")
            : t("기본 동작 · 32", "Core · 32");
        field.append(group);
      }
      (group || field).append(new Option(t(ko, en), v));
    }
    field.value = current[id];
    panel.append(field);
    return field;
  }
  const mode = select("mode", moves, t("발동 방식", "Cast pattern")),
    theme = select("theme", themes, t("속성", "Theme"));
  const hint = el("small");
  hint.id = "signature";
  panel.append(hint);
  const inputs = el("div");
  inputs.className = "params";
  panel.append(inputs);
  function fill(c) {
    for (const k of fields) $(k).value = c[k];
    theme.value = c.theme;
  }
  function applicable() {
    const m = mode.value;
    const uses = {
      range: !"orbit heal ward slash whirl".split(" ").includes(m),
      angle: ["fan", "sweep", "return", "slash"].includes(m),
      altitude:
        "rain storm meteor arc seek wall spikes heal leap vortex satellite"
          .split(" ")
          .includes(m),
      radius:
        "bolt beam rain storm meteor arc return seek chain twin wall orbit heal ward slash whirl wave mine vortex drain satellite crossfire"
          .split(" ")
          .includes(m),
      delay: m !== "chain",
      heading: !["ward", "ring"].includes(m),
    };
    const row = spec(m);
    hint.hidden = !row;
    hint.textContent = row
      ? t(row[7], row[8]) + " · " + row[3] + t("개 경로", " paths")
      : "";
    $("shots").parentElement.hidden = !!row;
    if (row)
      Object.assign(uses, {
        range: !["haven", "chimes"].includes(m),
        angle: false,
        delay: false,
        heading: true,
        altitude: ["sleet", "sunpod"].includes(m),
        radius: !["sunpod"].includes(m),
      });
    for (const [k, v] of Object.entries(uses)) $(k).parentElement.hidden = !v;
    $("shots").max = m === "chain" ? 12 : 24;
  }
  mode.onchange = () => {
    fill(cast({ mode: mode.value }).cast);
    applicable();
  };
  const labels = t(
    ["탄 수", "거리", "높이", "반경", "폭 °", "방향 °", "시차 0–0.32"],
    [
      "Shots",
      "Range",
      "Altitude",
      "Radius",
      "Spread °",
      "Aim °",
      "Stagger 0–0.32",
    ],
  );
  fields.forEach((k, i) => {
    const label = el("label", labels[i]),
      input = el("input");
    input.type = "number";
    input.id = k;
    input.min = limits[k][0];
    input.max = limits[k][1];
    input.step = k === "delay" ? 0.01 : k === "shots" ? 1 : 0.1;
    input.value = current[k];
    label.append(input);
    inputs.append(label);
  });
  applicable();
  const create = el("button", t("새 연출 만들기", "Generate cast"));
  create.id = "generate";
  create.className = "primary";
  create.onclick = () => {
    try {
      const options = {
        mode: mode.value,
        theme: theme.value,
        ...Object.fromEntries(fields.map((k) => [k, $(k).valueAsNumber])),
      };
      const recipe = cast(options);
      apply(recipe);
    } catch (e) {
      $("message").textContent = e.message;
    }
  };
  panel.append(create);
  panel.append(
    el(
      "small",
      t(
        "새로 만들면 레이어를 교체합니다. 되돌리기로 복구할 수 있습니다.",
        "Regenerates layers. Undo to recover.",
      ),
    ),
  );
  if (!d.cast) return;
  const list = events(d);
  if (spec(d.cast.mode)) {
    const title = el("strong", t(spec(d.cast.mode)[1], spec(d.cast.mode)[2]));
    title.className = "castname";
    panel.append(title);
  }
  const toggle = el("button", t("시전자 · 경로", "Caster & paths"));
  toggle.classList.toggle("selected", enabled);
  toggle.onclick = () => {
    enabled = !enabled;
    guides.visible = enabled;
    toggle.classList.toggle("selected", enabled);
  };
  const output = el("button", t("궤적 JSON ↓", "Paths JSON ↓"));
  output.id = "routefile";
  output.onclick = () => save("paths.json", list);
  panel.append(toggle, output);
  const table = el("div");
  table.className = "cues";
  for (const e of list) {
    const btn = el(
      "button",
      "#" +
        e.shot +
        "   " +
        e.launchSeconds.toFixed(2) +
        " → " +
        e.endSeconds.toFixed(2) +
        " s",
    );
    btn.onclick = () => seek(e.endSeconds / d.duration);
    table.append(btn);
  }
  panel.append(table);
}
