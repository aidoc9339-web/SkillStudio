import { centre, spec, rooted } from "./signatures.mjs";
import * as T from "three";
import { position, timing, clamp } from "./paths.mjs";
const up = new T.Vector3(0, 1, 0);
export function flight(mesh, l, c, i, time) {
  const index = i;
  i %= c.shots;
  const [a, b] = timing(c, i),
    role = l.role;
  const tail = role.startsWith("trail") ? Number(role.at(-1)) * 0.072 : 0;
  const t = clamp((time - a) / (b - a) - tail);
  const hit = clamp((time - b) / 0.2);
  const dest = position(c, i, 1);
  let pos = position(c, i, t),
    power = Math.min(1, t * 10, (1 - t) * 18);
  let width = 1,
    length = 1;
  const rot = new T.Quaternion();
  if (role === "source") {
    if (["loom", "spindle", "kiln", "ram", "haven"].includes(c.mode)) {
      pos = centre(c, time);
      pos[1] = l.type === "aegis" ? 1.17 : l.type === "slash" ? 0.92 : 0.065;
      power = Math.min(1, time * 8, (1 - time) * 7);
    } else if (c.mode === "sleet") {
      pos = position(c, 0, 1);
      pos[1] = 0.05;
      power = Math.min(1, time * 9, (1 - time) * 6);
    }
    if (l.type === "moth") width = 1 + 0.23 * Math.sin(54 * time);
  } else if (role === "sparks") {
    const j = Math.floor(index / c.shots),
      angle = j * 2.39996,
      d = (1.2 + 0.38 * Math.sin(j)) * Math.sqrt(hit);
    const v = new T.Vector3(
      Math.sin(angle),
      0.22 + 0.33 * (j % 4),
      Math.cos(angle),
    );
    pos = dest.map((p, k) => p + v.getComponent(k) * d);
    pos[1] -= 0.6 * hit * hit;
    power = Math.sin(Math.PI * hit) ** 0.55;
    width = 0.05;
    length = 0.32;
    rot.setFromUnitVectors(up, v.normalize());
  } else if (tail && l.type === "beam") {
    const lead = clamp((time - a) / (b - a) - tail + 0.072);
    const dir = new T.Vector3(...position(c, i, lead)).sub(
      new T.Vector3(...pos),
    );
    width = 0.9;
    length = dir.length() / (3.8 * l.size);
    power = Math.min(1, lead * 20, (1 - t) * 12);
    if (dir.lengthSq() > 1e-10) rot.setFromUnitVectors(up, dir.normalize());
  } else if (role === "mark") {
    pos = dest;
    pos[1] = 0.045;
    power = 0.65 * Math.min(1, time * 12, clamp((b - time) * 20));
  } else if (role === "impact" || role === "flash") {
    pos = dest;
    power =
      role === "impact"
        ? Math.sqrt(hit) * Math.min(1, (1 - hit) * 5)
        : Math.max(0, Math.sin(hit * Math.PI)) ** 0.55;
    if (c.mode === "ring" && role === "impact") power *= c.range / 2;
  } else if (role === "link") {
    const origin = ["storm", "boltgrid"].includes(c.mode)
      ? position(c, i, 0)
      : c.mode === "chain" || c.mode === "relay"
        ? position(c, i, 0)
        : [0, 1.1, 0];
    const dir = new T.Vector3(
      ...(["storm", "boltgrid"].includes(c.mode) ? dest : pos),
    ).sub(new T.Vector3(...origin));
    length = dir.length() / (l.type === "lightning" ? 3.2 : 3.8);
    width = 1 + 0.17 * Math.sin(time * 85 + i);
    pos = origin;
    if (length > 0) rot.setFromUnitVectors(up, dir.normalize());
  } else if (role === "head" && c.mode === "ring") {
    power = ((t * c.range) / 2) * Math.min(1, (1 - t) * 15);
  } else if (l.type === "comet" || l.type === "sword") {
    const dir = new T.Vector3(...position(c, i, clamp(t + 0.003))).sub(
      new T.Vector3(...position(c, i, clamp(t - 0.003))),
    );
    if (dir.lengthSq() > 1e-12) rot.setFromUnitVectors(up, dir.normalize());
    if (l.type === "comet") {
      width = 0.25;
      length = c.mode === "meteor" ? 0.46 : 0.52;
    }
  }
  if (role === "head" && c.mode === "ward") power *= c.radius / 1.7;
  if (
    role === "head" &&
    i === 0 &&
    ["driftglass", "moths", "spindle"].includes(c.mode)
  )
    power = 0;
  if (role === "head") {
    if (l.type === "moth") width = 1 + 0.41 * Math.cos(49 * time + i);
    if (l.type === "glacier") {
      width = 0.52;
      length = 1.49;
    }
    if (l.type === "card") {
      width = 1.22;
      length = 1.6;
    }
    if (l.type === "lightning") {
      width = 1;
      length = 0.61;
    }
  }
  const f = clamp((time - l.start) / (l.end - l.start));
  power *= Math.min(1, f * 30, (1 - f) * 30);
  mesh.position.set(...pos);
  mesh.position.y += l.height;
  mesh.quaternion
    .copy(rot)
    .multiply(
      new T.Quaternion().setFromEuler(
        new T.Euler(
          (l.tilt * Math.PI) / 180,
          (l.yaw * Math.PI) / 180 + l.spin * 6.283185 * f,
          0,
        ),
      ),
    );
  mesh.scale
    .set(width, length, width)
    .multiplyScalar(l.size)
    .max(new T.Vector3(0.001, 0.001, 0.001))
    .multiplyScalar(Math.max(0.000001, power));
}
