// This runs only inside the bundled editor. Only the embedding parent may request data.
(() => {
  if (window.parent === window) return;
  const editor = document.documentElement.dataset.studio;
  let deferred = null;
  function take() {
    if (editor === "SkillFlare3D") return window.effectIO.get();
    if (deferred && source === "Demo") return deferred;
    if (typeof dirty !== "undefined" && dirty)
      throw Error("먼저 편집기의 변경 적용을 누르세요. Apply changes first.");
    if (editor === "SkillFlare") return p;
    if (editor === "SkillJudge") {
      judge(s);
      return s;
    }
    if (editor === "SkillBalanceLab") return lab;
    return data;
  }
  function put(v) {
    if (editor === "SkillFlare3D") {
      window.effectIO.put(v);
      return;
    }
    if (editor === "SkillFlare") {
      p = recipe(v);
      active = 0;
      n = 0;
      img = null;
      quickSession = null;
      setup();
      return;
    }
    if (editor === "SkillJudge") {
      judge(v);
      s = v;
      build();
      return;
    }
    if (editor === "SkillBalanceLab") {
      commit(v, null, true);
      return;
    }
    if (editor === "SkillReadability" && source === "Demo") {
      deferred = v;
      $("error").textContent =
        "PNG 필요 · Load effect PNG, then clean PNG for difference mode. Stored settings will be restored.";
      window.pendingConfig = v;
      return;
    }
    if (
      [
        "SkillForgeAI",
        "SkillCombo",
        "SkillEvolution",
        "SkillReadability",
      ].includes(editor)
    )
      commit(v, 0);
    else commit(v);
  }
  function bake() {
    const w = 6,
      h = Math.ceil(p.frames / w),
      side = 256,
      atlas = document.createElement("canvas");
    atlas.width = w * side;
    atlas.height = h * side;
    const ctx = atlas.getContext("2d");
    for (let i = 0; i < p.frames; i++) {
      const tile = document.createElement("canvas");
      tile.width = tile.height = side;
      render(tile.getContext("2d"), i, side);
      ctx.drawImage(tile, (i % w) * side, Math.floor(i / w) * side);
    }
    return {
      pixels: ctx.getImageData(0, 0, atlas.width, atlas.height),
      w,
      h,
      frames: p.frames,
    };
  }
  function attach(a) {
    if (editor === "SkillReadability") {
      image = a.pixels;
      clean = null;
      source = "SkillFlare";
      frame = 0;
      window.pendingConfig = null;
      commit(
        {
          ...(deferred || data),
          mode: "overlay",
          columns: a.w,
          rows: a.h,
          frames: a.frames,
        },
        0,
      );
      return result;
    }
    if (editor === "SkillJudge") {
      const c = document.createElement("canvas");
      c.width = a.pixels.width;
      c.height = a.pixels.height;
      c.getContext("2d").putImageData(a.pixels, 0, 0);
      sheet = c;
      controls[0].value = a.w;
      controls[1].value = a.h;
      $("frame").value = 1;
      sheetLabels();
      plot();
      return;
    }
    throw Error("Invalid target");
  }
  addEventListener("message", (ev) => {
    if (ev.source !== parent || ev.data?.studio !== editor) return;
    const { id, op, payload } = ev.data;
    try {
      let value;
      if (op === "get") value = take();
      else if (op === "put") {
        put(payload);
        value = take();
      } else if (op === "sheet" && editor === "SkillFlare") value = bake();
      else if (op === "attach") value = attach(payload);
      else if (op === "report" && editor === "SkillReadability") value = result;
      else throw Error("Invalid request");
      parent.postMessage({ studio: editor, id, value }, "*");
    } catch (e) {
      parent.postMessage({ studio: editor, id, error: e.message }, "*");
    }
  });
  parent.postMessage({ studio: editor, ready: true }, "*");
})();
