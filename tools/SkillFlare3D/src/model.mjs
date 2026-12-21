import { material, finish, sculpt } from "./surfaces.mjs";
import { flight } from "./flight.mjs";
import * as T from "three";
import { validate } from "./recipes.mjs";
const tau = 2 * Math.PI,
  deg = Math.PI / 180,
  vec = (...v) => new T.Vector3(...v),
  TAU = tau;
function ribbon(type, rng) {
  const pts = [],
    colors = [];
  const put = (p, c) => {
    pts.push(...p);
    colors.push(c, c, c);
  };
  const quad = (a, b, c, d, f = 1, h = f) => {
    put(a, f);
    put(b, f);
    put(c, h);
    put(a, f);
    put(c, h);
    put(d, h);
  };
  const circle = (r, a, y = 0) => [r * Math.cos(a), y, r * Math.sin(a)];
  function band(r, width, start = 0, span = tau, y = 0) {
    const segments = Math.ceil((120 * span) / tau);
    for (let j = 0; j < segments; j++) {
      const a = start + (span * j) / segments,
        b = start + (span * (j + 1)) / segments;
      quad(
        circle(r, a, y),
        circle(r + width, a, y),
        circle(r + width, b, y),
        circle(r, b, y),
      );
    }
  }
  function segment(a, b, width) {
    const v = vec(...b)
        .sub(vec(...a))
        .normalize(),
      up = Math.abs(v.y) < 0.95 ? vec(0, 1, 0) : vec(1, 0, 0);
    const n = v.clone().cross(up).normalize().multiplyScalar(width),
      m = v.clone().cross(n);
    for (const k of [n, m])
      quad(
        vec(...a)
          .add(k)
          .toArray(),
        vec(...a)
          .sub(k)
          .toArray(),
        vec(...b)
          .sub(k)
          .toArray(),
        vec(...b)
          .add(k)
          .toArray(),
      );
  }
  if (type === "hook") {
    for (let j = 0; j < 36; j++) {
      const point = (u, inset) => {
        const a = 3.9 * u,
          r = 0.84 - 0.32 * u - inset * 0.27 * Math.sin(Math.PI * u);
        return [r * Math.cos(a), r * Math.sin(a), 0.24 * u];
      };
      const a = j / 36,
        b = (j + 1) / 36;
      quad(
        point(a, 0),
        point(a, 1),
        point(b, 1),
        point(b, 0),
        0.23 + a * 0.7,
        0.23 + b * 0.7,
      );
    }
    segment([0.84, 0, 0], [0.33, -0.68, 0], 0.034);
  } else if (type === "bud" || type === "chime") {
    const bud = type === "bud";
    for (let i = 0; i < 6; i++) {
      const a = (tau * i) / 6,
        r = bud ? 0.47 : 0.39;
      const A = circle(r, a, 0),
        B = circle(r, a + tau / 6, 0),
        C = circle(bud ? 0.12 : 0.56, a + 0.25, -0.46),
        D = circle(bud ? 0.12 : 0.56, a + 0.25 + tau / 6, -0.46);
      segment(A, B, 0.021);
      segment(A, [0, 0.69, 0], 0.024);
      segment(A, C, 0.017);
      segment(C, D, 0.018);
      quad(A, B, D, C, 0.28, 0.07);
    }
    segment([0, 0.68, 0], [0, -0.72, 0], 0.061);
  } else if (type === "moth") {
    for (const k of [-1, 1])
      for (const dir of [-1, 1]) {
        const a = [0, 0, 0],
          b = [0.49 * k, 0.31 * dir, 0.18],
          c = [1.06 * k, dir * 0.74, -0.09],
          d = [k * 0.78, dir * 0.07, -0.24];
        quad(a, b, c, d, 0.09, 0.65);
        segment(a, c, 0.018);
        segment(c, d, 0.034);
        segment(d, a, 0.014);
      }
    segment([0, -0.32, 0], [0, 0.35, 0], 0.09);
  } else if (type === "petal") {
    const side = (t, k) => [
      0.14 + 1.85 * t,
      0.62 * t * t + 0.25 * Math.sin(t * Math.PI),
      k * 0.34 * Math.sin(t * Math.PI),
    ];
    for (let i = 0; i < 24; i++) {
      const a = i / 24,
        b = (i + 1) / 24;
      quad(
        side(a, 1),
        side(a, -1),
        side(b, -1),
        side(b, 1),
        0.18 + 0.7 * a,
        0.18 + 0.7 * b,
      );
    }
  } else if (["sword", "card", "star", "cross"].includes(type)) {
    const line = (a, b, c, d, w) => segment([a, b, 0], [c, d, 0], w);
    if (type === "sword") {
      line(0, -0.7, 0, 0.7, 0.042);
      line(-0.25, -0.41, 0.25, -0.41, 0.035);
      for (const k of [-1, 1]) {
        line(k * 0.09, -0.36, k * 0.09, 0.56, 0.015);
        line(k * 0.09, 0.56, 0, 0.78, 0.015);
      }
    } else if (type === "cross") {
      line(0, -0.35, 0, 0.35, 0.063);
      line(-0.25, 0.06, 0.25, 0.06, 0.063);
    } else {
      if (type === "card")
        for (const k of [-1, 1]) {
          line(-0.32, 0.49 * k, 0.32, 0.49 * k, 0.021);
          line(0.32 * k, -0.49, 0.32 * k, 0.49, 0.021);
        }
      const pt = (i) => {
        const a = (i * Math.PI) / 5,
          r = (i % 2 ? 0.32 : 1) * (type === "card" ? 0.21 : 0.59);
        return [Math.sin(a) * r, Math.cos(a) * r, 0];
      };
      for (let i = 0; i < 10; i++) segment(pt(i), pt(i + 1), 0.021);
    }
  } else if (type === "seal") {
    for (const [radius, width] of [
      [1.05, 0.018],
      [1.12, 0.012],
      [1.52, 0.036],
      [1.9, 0.018],
      [2, 0.042],
    ])
      band(radius, width);
    for (let i = 0; i < 72; i++) {
      const angle = (tau * i) / 72;
      band(i % 3 ? 1.79 : 1.63, i % 3 ? 0.08 : 0.23, angle, 0.016);
      if (i % 6 === 0) {
        const p = angle + Math.PI / 12;
        for (const sign of [-1, 1]) {
          segment(circle(1.57, p), circle(1.73, p + sign * 0.07), 0.014);
          segment(circle(1.73, p + sign * 0.07), circle(1.88, p), 0.014);
        }
        segment(
          circle(1.46, angle),
          circle(1.46, angle + (Math.PI * 2) / 3),
          0.011,
        );
        band(0.84, 0.035, angle, 0.27);
      }
    }
  } else if (type === "nova") {
    band(1.94, 0.06);
    band(1.8, 0.012);
    for (let i = 0; i < 12; i++) band(2.08, 0.022, (i * tau) / 12, 0.25);
  } else if (type === "aegis") {
    const g = new T.EdgesGeometry(
      new T.IcosahedronGeometry(1.7, 1),
      1,
    ).getAttribute("position");
    for (let j = 0; j < g.count; j += 2)
      segment(
        vec().fromBufferAttribute(g, j).toArray(),
        vec()
          .fromBufferAttribute(g, j + 1)
          .toArray(),
        0.007,
      );
  } else if (type === "lightning") {
    let prev = [0, 0, 0];
    for (let j = 1; j <= 15; j++) {
      const next = [
        j === 15 ? 0 : (rng() - 0.5) * 0.35,
        (j * 3.2) / 15,
        j === 15 ? 0 : (rng() - 0.5) * 0.35,
      ];
      segment(prev, next, 0.024);
      if (j % 4 === 2)
        segment(next, [next[0] + 0.26, next[1] + 0.4, next[2] + 0.31], 0.009);
      prev = next;
    }
  } else if (type === "helix" || type === "slash") {
    const slash = type === "slash";
    function pair(t) {
      const a = t * (slash ? 4.9 : 7.2),
        y = slash ? Math.sin(t * Math.PI) * 0.14 : 3.2 * t,
        r = slash ? 1.95 : 1.45 - 0.84 * t + 0.24 * Math.sin(5 * t);
      const w = 0.002 + (slash ? 0.33 : 0.17) * Math.sin(t * Math.PI) ** 0.8;
      return [circle(r, a, y), circle(r - w, a, y + (slash ? 0.04 : w))];
    }
    for (let j = 0; j < 96; j++) {
      const [a, b] = pair(j / 96),
        [c, d] = pair((j + 1) / 96);
      quad(a, b, d, c, 0.1 + (0.9 * j) / 96, 0.1 + (0.9 * (j + 1)) / 96);
    }
  } else if (type === "beam") {
    for (let i = 0; i < 8; i++) {
      const a = (tau * i) / 8,
        b = a + tau / 8;
      quad(
        circle(0.044, a),
        circle(0.044, b),
        circle(0.018, b, 3.8),
        circle(0.018, a, 3.8),
        1,
        0.55,
      );
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
  geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  return geo;
}
function crystal() {
  const g = new T.OctahedronGeometry(1, 0),
    a = g.attributes.position,
    cs = [];
  for (let i = 0; i < a.count; i++) {
    const t = a.getY(i) > 0 ? 1 : 0.12 + 0.55 * Math.abs(a.getX(i));
    cs.push(t, t, t);
  }
  g.deleteAttribute("uv");
  g.setAttribute("color", new T.Float32BufferAttribute(cs, 3));
  return g;
}
export function build(recipe) {
  const stats = validate(recipe);
  const root = new T.Group();
  root.name = "SkillEffect";
  const nodes = [],
    cache = new Map();
  for (const [idx, l] of recipe.layers.entries()) {
    if (!l.enabled) continue;
    let seed = (recipe.seed + idx * 10007) >>> 0;
    const random = () =>
      (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
    const k = l.type,
      orientation = new T.Quaternion().setFromEuler(
        new T.Euler(l.tilt * deg, l.yaw * deg, 0, "YXZ"),
      );
    const kind = finish(l, recipe),
      mat = material(l, recipe, kind);
    for (let i = 0; i < l.count; i++) {
      const custom =
        ["glacier", "basalt"].includes(k) ||
        (recipe.look !== "classic" &&
          ["shards", "core", "comet", "orbit", "sword"].includes(k));
      const key = custom
        ? k + kind + idx + "_" + (i % 8)
        : k === "lightning"
          ? k + "_" + idx + "_" + i
          : k;
      if (!cache.has(key))
        cache.set(
          key,
          custom
            ? sculpt(k, recipe.seed + idx * 83 + i * 7919, kind)
            : ["core", "shards", "comet", "orbit", "embers"].includes(k)
              ? crystal()
              : ribbon(k, random),
        );
      const mesh = new T.Mesh(cache.get(key), mat);
      if (!mesh.geometry.attributes.normal) {
        mesh.geometry.computeVertexNormals();
        const normal = mesh.geometry.attributes.normal;
        for (let j = 0; j < normal.count; j++)
          if (
            normal.getX(j) === 0 &&
            normal.getY(j) === 0 &&
            normal.getZ(j) === 0
          )
            normal.setXYZ(j, 0, 1, 0);
      }
      mesh.castShadow = mesh.receiveShadow =
        recipe.look !== "classic" && !mat.transparent;
      mesh.name = "L" + idx + "_" + k + "_" + i;
      root.add(mesh);
      const fraction = i / l.count,
        phase = tau * fraction,
        V = random(),
        W = random(),
        U = random();
      function animate(time) {
        if (l.role) {
          flight(mesh, l, recipe.cast, i, time);
          if (recipe.look !== "classic" && l.role === "head" && k === "comet")
            mesh.scale.multiplyScalar(1.24);
          return;
        }
        const u = Math.max(
          0,
          Math.min(1, (time - l.start) / (l.end - l.start)),
        );
        const appear = Math.min(1, u * 8, (1 - u) * 6),
          wave = Math.sin(Math.PI * u);
        const spin = l.spin * tau * u,
          angle = phase + spin,
          dist = 1.4;
        let x = 0,
          y = 0,
          z = 0,
          rx = 0,
          ry = -angle,
          rz = 0,
          sx = 1,
          sy = 1,
          sz = 1;
        const radial = (r, a = angle) => {
          x = r * Math.cos(a);
          z = r * Math.sin(a);
        };
        if (k === "glacier" || k === "basalt") {
          const rock = k === "basalt";
          const grow =
            Math.min(1, Math.max(0, (u - 0.11 * V) * 3.6)) *
            (1 - Math.max(0, (u - 0.77) / 0.23) ** 2);
          const rd = rock ? 0.48 + V * 1.65 : 0.23 + 1.1 * V;
          radial(rd, angle);
          const h = rock
            ? 0.07 + 0.24 * U
            : (0.36 + 1.22 * (1 - V)) * (0.67 + 0.45 * W);
          sx =
            (rock ? 0.09 + 0.31 * W : 0.16 + 0.25 * U) * (0.56 + 0.44 * grow);
          sz = sx * (0.61 + 0.39 * W);
          sy = h * (0.04 + 0.96 * grow);
          y =
            sy * (rock ? 0.2 : 0.69) -
            0.09 +
            (rock ? Math.sin(Math.min(1, u * 2.6) * Math.PI) * U * 0.55 : 0);
          rz = rock ? W * 1.6 : -0.18 - 0.64 * V;
          rx = rock ? U * 0.98 : (W - 0.5) * 0.43;
          ry = -angle;
        } else if (k === "petal") {
          rz = 0.5 * Math.sin(tau * u + phase * 0.5);
          y = 0.34 + 0.28 * wave;
        } else if (["sword", "card", "star", "cross"].includes(k)) {
          radial(1.3 * wave);
          y = 0.93 + 0.5 * Math.sin(phase + 3 * u);
          ry = -angle + Math.PI / 2;
          rz = k === "sword" ? -0.65 * wave : k === "star" ? spin : 0;
        }
        if (k === "seal") {
          sx = sy = sz = (1 - 0.4 * (1 - wave)) * (1 - 0.18 * fraction);
          y = 0.01 + i * 0.025;
        }
        if (k === "nova") {
          const f = (u + fraction) % 1;
          sx =
            sy =
            sz =
              (0.06 + Math.pow(f, 0.6)) * Math.min(1, f * 20, (1 - f) * 10);
          y = 0.07 + 0.24 * f;
        } else if (k === "helix") {
          rx = 0.085;
          sy = 0.48 + 0.6 * wave;
          sx = sz = 0.82 + 0.17 * wave;
        } else if (k === "slash") {
          y = 1.32 + 0.45 * Math.sin(angle);
          rz = 0.42 * Math.cos(phase);
          rx = 0.4 * Math.sin(phase);
          sx = sz = 0.8 + 0.2 * wave;
          ry = -angle - 2.7 * u;
        } else if (k === "shards") {
          radial((1.05 + 0.28 * V) * (0.6 + 0.4 * wave), phase + spin * 0.22);
          y = 0.35 + 0.4 * wave + U * 0.35;
          rz = -0.22 - 0.32 * W;
          ry = -phase - spin * 0.22;
          sx = sz = 0.074 + 0.09 * U;
          sy = (0.28 + 0.72 * V) * (0.15 + 0.9 * wave);
        } else if (k === "orbit") {
          radial(1.64, angle);
          y = 1.4 + 0.38 * Math.sin(3 * angle);
          sx = sy = 0.06 + 0.05 * V;
          sz = 0.19 + 0.13 * U;
          rx = 0.4 * Math.cos(3 * angle);
        } else if (k === "beam") {
          radial(i ? 0.18 : 0);
          sx = sz = i ? 0.52 : 2 + 0.5 * Math.sin(13 * u);
          sy = 0.3 + 0.7 * wave;
        } else if (k === "lightning") {
          radial(0.78 + V * 0.8, phase + spin * 0.04);
          rz = -0.15;
          sy = 0.7 + 0.34 * W;
          sx = sz = 0.65 + 0.35 * Math.sin(52 * u + phase);
        } else if (k === "core") {
          y = 0.26 + fraction * 0.5;
          rx = spin;
          rz = spin * 0.4;
          sx = sy = sz = 0.19 + 0.2 * wave + 0.055 * Math.sin(tau * u * 3);
        } else if (k === "aegis") {
          y = 1.35;
          rx = spin * 0.4;
          sx = sy = sz = 0.76 + 0.23 * wave;
        } else if (k === "comet") {
          const f = (u + fraction) % 1;
          radial(0.5 + 1.1 * V, phase);
          y = 3.7 * (1 - f);
          rz = 0.32;
          sx = sz = 0.16 * Math.sin(f * Math.PI);
          sy = 0.76 * Math.sin(f * Math.PI);
        } else if (k === "embers") {
          const f = (u + U) % 1;
          radial((0.24 + V * 1.7) * (0.4 + f * 0.76), phase + spin * 0.26);
          y = 3.35 * f * (0.45 + 0.55 * W);
          sx = sz = 0.025 * Math.sin(Math.PI * f);
          sy = sx * (1 + W * 4);
          rz = -0.33;
        }
        const p = l.path,
          r = l.travel ?? 1,
          t = time,
          h = Math.sin(Math.PI * t),
          a = tau * t;
        if (p === "sweep") x += r * (6 * t - 3);
        if (p === "fall") y += 4 * r * (1 - t);
        if (p === "rise") y += 4 * r * t;
        if (p === "orbit") {
          x += 2 * r * Math.cos(a);
          z += 2 * r * Math.sin(a);
        }
        if (p === "dash") x += r * (6 * Math.min(1, t * t * 2) - 3);
        if (p === "spiral") {
          x += 2 * r * (1 - t) * Math.cos(a * 2);
          z += 2 * r * (1 - t) * Math.sin(a * 2);
          y += r * 3 * t;
        }
        if (p === "pulse") {
          const v = 1 + 0.2 * r * Math.sin(3 * a);
          sx *= v;
          sy *= v;
          sz *= v;
        }
        if (p === "spin") ry += a * r;
        if (p === "arc") {
          x += r * (6 * t - 3);
          y += 3 * h * r;
        }
        if (p === "forward") z += r * (3 - 6 * t);
        if (p === "fan") {
          x += r * 6 * (fraction - 0.5) * t;
          z -= r * 4 * t;
        }
        if (p === "radial") {
          x += 3 * r * t * Math.cos(phase);
          z += 3 * r * t * Math.sin(phase);
        }
        if (p === "meteor") {
          x += 4 * r * (t - 1);
          y += 5 * r * (1 - t * t);
        }
        if (p === "rain") {
          x += r * (W - 0.5) * 5;
          y += r * 5 * (1 - t);
          z += r * (U - 0.5) * 5;
        }
        if (p === "beam") {
          rx += Math.PI / 2;
          sy *= 1 + 2 * h * r;
        }
        if (p === "chain") {
          x += r * (6 * t - 3);
          z += r * Math.sin(3 * a);
        }
        if (p === "implosion") {
          x += 4 * r * (1 - t) * Math.cos(phase);
          z += 4 * r * (1 - t) * Math.sin(phase);
        }
        if (p === "wave") {
          y += r * Math.sin(a * 2 + phase);
          x += r * (4 * t - 2);
        }
        if (p === "spikes") {
          sy *= 1 + 3 * r * Math.max(0, Math.sin(2 * a + phase));
          x += 4 * r * (fraction - 0.5);
        }
        if (p === "return") z -= 4 * r * h;
        if (p === "swap") {
          x += 2 * r * Math.tanh((t - 0.5) * 18);
          y += r * h;
        }
        if (p === "swing") {
          x += 3 * r * (2 * t - 1);
          z += 3 * r * h;
        }
        mesh.position
          .set(x * l.size, y * l.size, z * l.size)
          .applyQuaternion(orientation);
        mesh.position.y += l.height;
        mesh.quaternion
          .setFromEuler(new T.Euler(rx, ry, rz, "YXZ"))
          .premultiply(orientation);
        mesh.scale
          .set(sx, sy, sz)
          .multiplyScalar(l.size * Math.max(0.000001, appear));
      }
      nodes.push({ mesh, animate });
    }
  }
  const pose = (u) => {
    for (const node of nodes) node.animate(u);
    root.updateMatrixWorld(true);
  };
  const dispose = () => {
    for (const g of cache.values()) g.dispose();
    for (const m of new Set(nodes.map((n) => n.mesh.material))) m.dispose();
  };
  pose(0.45);
  return { root, nodes, pose, dispose, stats };
}
export function sample(d, t) {
  if (!Number.isFinite(t) || t < 0 || t > d.duration)
    throw Error("Time in seconds must be within clip");
  const scene = build(d);
  scene.pose(t / d.duration);
  const out = scene.nodes.map(({ mesh: m }) => ({
    name: m.name,
    xyz: m.position.toArray(),
    rotation: m.quaternion.toArray(),
    scale: m.scale.toArray(),
  }));
  scene.dispose();
  return out;
}
