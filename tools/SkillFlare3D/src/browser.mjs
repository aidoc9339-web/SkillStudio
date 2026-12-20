import {
  search,
  forms,
  elements,
  genres,
  motions,
  compose,
  byCode,
} from "./library.mjs";
const $ = (id) => document.getElementById(id);
let page = 0;
export function browser(t, apply) {
  function options(id, items, label) {
    const field = $(id),
      saved = field.value;
    field.replaceChildren(
      new Option(label, ""),
      ...items.map(([id, k, e]) => new Option(t(k, e), id)),
    );
    field.value = saved;
    field.setAttribute("aria-label", label);
    field.onchange = () => {
      page = 0;
      render();
    };
  }
  options(
    "genre",
    [["base", "기본 2,000", "Base 2,000"], ...genres],
    t("전체 장르", "All genres"),
  );
  options("form", forms, t("모든 형태", "All forms"));
  options("element", elements, t("모든 속성", "All elements"));
  options("motion", motions, t("기본 이동 경로", "Base motion"));
  $("query").placeholder = t("검색 · 이름 / SF 번호", "Name / SF code");
  $("query").oninput = () => {
    page = 0;
    render();
  };
  $("shuffle").textContent = t("랜덤", "Shuffle");
  $("reset").textContent = t("초기화", "Reset");
  $("reset").onclick = () => {
    for (const id of ["genre", "query", "form", "element", "motion"])
      $(id).value = "";
    page = 0;
    render();
  };
  $("mix").textContent = t("선택 조합으로 만들기", "Mix selection");
  $("mix").onclick = () => {
    const pick = (id, items) =>
      $(id).value || items[Math.floor(Math.random() * items.length)][0];
    apply(
      compose({
        form: pick("form", forms),
        element: pick("element", elements),
        motion: pick("motion", motions),
        seed: Math.floor(Math.random() * 1e6),
      }),
    );
  };
  $("mix").title = t(
    "미선택 항목은 무작위입니다. 장르와 검색어는 목록에만 적용됩니다.",
    "Blank fields roll randomly. Genre and search only filter the list.",
  );
  function render() {
    const genre = $("genre").value;
    const hits = search($("query").value).filter(
      (r) =>
        (!genre || r.genre === (genre === "base" ? "" : genre)) &&
        ["form", "element", "motion"].every(
          (id) => !$(id).value || r[id] === $(id).value,
        ),
    );
    const n = hits.length;
    $("total").textContent = n.toLocaleString();
    $("back").disabled = page === 0;
    $("more").disabled = page * 5 + 5 >= n;
    $("pages").textContent = n
      ? page + 1 + " / " + Math.ceil(n / 5)
      : t("결과 없음", "No results");
    $("back").onclick = () => {
      page--;
      render();
    };
    $("more").onclick = () => {
      page++;
      render();
    };
    $("shuffle").disabled = !n;
    $("shuffle").onclick = () =>
      apply(byCode(hits[Math.floor(Math.random() * n)].code));
    $("results").replaceChildren(
      ...hits.slice(page * 5, page * 5 + 5).map((r) => {
        const btn = document.createElement("button"),
          code = document.createElement("small");
        code.textContent = r.code;
        btn.append(code, t(r.ko, r.en));
        btn.onclick = () => apply(byCode(r.code));
        return btn;
      }),
    );
  }
  render();
}
