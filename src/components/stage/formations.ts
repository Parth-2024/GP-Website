import * as THREE from "three";
import type { FormationName } from "./store";

/**
 * Every formation is the same set of hexagonal cells in a different arrangement.
 * Each cell takes three texels: [x y z size] [axis-x axis-y axis-z glow] [phase length tint group].
 */
interface Cell {
  p: [number, number, number];
  /** Cell radius. */
  s: number;
  /** Direction of the prism's axis. */
  n?: [number, number, number];
  /** Resting light, 0 to about 2. */
  glow?: number;
  /** Position along the path that light pulses travel, 0 to 1. Negative: no pulse. */
  phase?: number;
  /** Prism length relative to its radius. */
  h?: number;
  /** 0 brand blue, 1 pale sky. */
  tint?: number;
  /** Process step this cell belongs to, or -1. */
  group?: number;
}

export const FORMATION_ORDER: FormationName[] = [
  "emblem", "field", "web", "automation", "ai", "cloud", "infra", "steps", "sunrise",
];

const TAU = Math.PI * 2;
const HEX = Math.sqrt(3);

function random(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Calls back with every hex-grid centre inside a width by height rectangle. */
function hexGrid(width: number, height: number, r: number, visit: (x: number, y: number) => void) {
  const dx = r * HEX;
  const dy = r * 1.5;
  const rows = Math.floor(height / dy / 2);
  const cols = Math.floor(width / dx / 2);
  for (let j = -rows; j <= rows; j++) {
    const shift = Math.abs(j) % 2 ? dx / 2 : 0;
    for (let i = -cols; i <= cols; i++) {
      const x = i * dx + shift;
      if (Math.abs(x) <= width / 2) visit(x, j * dy);
    }
  }
}

/** The two interlaced hexagons of the GP Tech emblem, woven over and under each other. */
function emblem(): Cell[] {
  const cells: Cell[] = [];
  const R = 1.95;
  const perEdge = 20;
  for (let ring = 0; ring < 2; ring++) {
    const turn = ring * (Math.PI / 6);
    for (let e = 0; e < 6; e++) {
      const a0 = (e / 6) * TAU + turn + Math.PI / 2;
      const a1 = ((e + 1) / 6) * TAU + turn + Math.PI / 2;
      for (let k = 0; k < perEdge; k++) {
        const t = k / perEdge;
        const x = Math.cos(a0) * (1 - t) + Math.cos(a1) * t;
        const y = Math.sin(a0) * (1 - t) + Math.sin(a1) * t;
        // The rings cross twice on each edge: pass over once, under once.
        const weave = Math.sin(t * TAU) * 0.17 * (ring ? -1 : 1);
        for (let lane = 0; lane < 3; lane++) {
          const f = R * (1 - lane * 0.052);
          cells.push({
            p: [x * f, y * f, weave + (lane === 1 ? 0.05 : 0)],
            s: 0.058,
            n: [0, 0, 1],
            h: 2.4,
            glow: lane === 1 ? 0.55 : 0.04,
            phase: ((e + t) / 6 + ring * 0.5) % 1,
            tint: ring,
          });
        }
      }
    }
  }
  // Light held in the centre.
  const inner = 330;
  for (let i = 0; i < inner; i++) {
    const y = 1 - (i / (inner - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.399963;
    const n: [number, number, number] = [Math.cos(a) * r, y, Math.sin(a) * r];
    cells.push({
      p: [n[0] * 0.62, n[1] * 0.62, n[2] * 0.62],
      s: 0.052, n, h: 1.2, glow: i % 5 === 0 ? 1.5 : 0.12, tint: 0.7, phase: (y + 1) / 2,
    });
  }
  return cells;
}

/** A calm rolling plain of cells, for pages where the words matter most. */
function field(): Cell[] {
  const cells: Cell[] = [];
  hexGrid(11, 6.6, 0.128, (x, z) => {
    const wave = Math.sin(x * 0.9 + z * 0.5) * 0.24 + Math.cos(z * 1.3 - x * 0.35) * 0.18;
    cells.push({
      p: [x, -0.95 + wave, z - 0.6],
      s: 0.115,
      h: 1.6 + wave * 2,
      glow: wave > 0.3 ? 0.35 : 0.02,
      phase: (((x + z * 0.5) / 11 + 0.5) % 1 + 1) % 1,
      tint: 0.4,
    });
  });
  return cells;
}

/** A browser window with a phone standing in front of it. */
function web(): Cell[] {
  const cells: Cell[] = [];
  const r = 0.055;
  hexGrid(3.7, 2.45, r, (x, y) => {
    const u = x / 3.7 + 0.5;
    const v = 0.5 - y / 2.45;
    let glow = 0.02;
    let lift = 0;
    let tint = 0;
    if (v < 0.11) {
      const dot = u < 0.2 && Math.abs(v - 0.055) < 0.035 && Math.abs(((u * 17) % 1) - 0.5) < 0.3;
      glow = dot ? 1.4 : 0.16;
      lift = 0.05;
    } else if (u > 0.06 && u < 0.5 && v > 0.22 && v < 0.33) {
      glow = 1.15; lift = 0.1; tint = 0.9; // headline
    } else if (u > 0.06 && u < 0.42 && v > 0.4 && v < 0.45) {
      glow = 0.4; lift = 0.05;
    } else if (u > 0.06 && u < 0.24 && v > 0.52 && v < 0.61) {
      glow = 1.3; lift = 0.14; tint = 0.2; // button
    } else if (u > 0.57 && u < 0.94 && v > 0.2 && v < 0.62) {
      glow = 0.3 + 0.5 * Math.max(0, Math.sin(u * 22) * Math.sin(v * 16));
      lift = 0.1; tint = 0.5; // picture
    } else if (v > 0.72 && v < 0.93 && ((u - 0.06) % 0.305) < 0.265 && u > 0.06 && u < 0.94) {
      glow = 0.24; lift = 0.08; // three cards
    }
    const bend = -Math.pow(x / 3.7, 2) * 0.55;
    cells.push({ p: [x - 0.1, y + 0.12, bend + lift], s: r * 0.95, n: [x * 0.16, 0, 1], h: 1.5, glow, tint, phase: v });
  });
  hexGrid(0.82, 1.6, r * 0.9, (x, y) => {
    const v = 0.5 - y / 1.6;
    const edge = Math.abs(x) > 0.34 || v < 0.05 || v > 0.95;
    const row = v > 0.18 && Math.floor(v * 7) % 2 === 1;
    cells.push({
      p: [x + 1.62, y - 0.42, 0.72 + (row && !edge ? 0.05 : 0)],
      s: r * 0.86, n: [-0.18, 0, 1], h: 1.8,
      glow: edge ? 0.75 : row ? 0.7 : 0.03, tint: edge ? 1 : 0.4, phase: v,
    });
  });
  return cells;
}

/** An endless loop: work that comes back round without anyone pushing it. */
function automation(): Cell[] {
  const cells: Cell[] = [];
  const steps = 125;
  const curve = (a: number) => {
    const k = 2.15 / (1 + Math.sin(a) ** 2);
    return new THREE.Vector3(Math.cos(a) * k, Math.sin(a) * Math.cos(a) * k * 1.12, Math.sin(a) * 0.42);
  };
  const forward = new THREE.Vector3(0, 0, 1);
  for (let i = 0; i < steps; i++) {
    const t = i / steps;
    const p = curve(t * TAU);
    const tangent = curve(t * TAU + 0.01).sub(p).normalize();
    const across = new THREE.Vector3().crossVectors(tangent, forward).normalize();
    for (let lane = -3; lane <= 3; lane++) {
      const q = p.clone().addScaledVector(across, lane * 0.082);
      const rail = Math.abs(lane) === 3;
      const parcel = lane === 0 && (i % 25 === 0 || i % 25 === 12);
      cells.push({
        p: [q.x, q.y + 0.1, q.z + (rail ? 0.07 : parcel ? 0.16 : 0)],
        s: parcel ? 0.115 : 0.044, n: [0, 0, 1],
        h: rail ? 3 : parcel ? 2.4 : 1,
        glow: parcel ? 1.6 : rail ? 0.22 : 0.03,
        tint: parcel ? 0.9 : 0.1, phase: (t * 3) % 1,
      });
    }
  }
  return cells;
}

/** Nodes in three shells, wired to their nearest neighbours. */
function ai(): Cell[] {
  const cells: Cell[] = [];
  const nodes: THREE.Vector3[] = [new THREE.Vector3()];
  const shell = (count: number, radius: number, twist: number) => {
    for (let i = 0; i < count; i++) {
      const y = 1 - ((i + 0.5) / count) * 2;
      const r = Math.sqrt(1 - y * y);
      const a = i * 2.399963 + twist;
      nodes.push(new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r).multiplyScalar(radius));
    }
  };
  shell(9, 0.95, 0);
  shell(24, 1.85, 0.7);
  nodes.forEach((node, index) => {
    const size = index === 0 ? 0.36 : index < 10 ? 0.17 : 0.12;
    const count = index === 0 ? 90 : index < 10 ? 26 : 16;
    for (let i = 0; i < count; i++) {
      const y = 1 - ((i + 0.5) / count) * 2;
      const r = Math.sqrt(1 - y * y);
      const a = i * 2.399963;
      const n: [number, number, number] = [Math.cos(a) * r, y, Math.sin(a) * r];
      cells.push({
        p: [node.x + n[0] * size, node.y + n[1] * size + 0.1, node.z + n[2] * size],
        s: index === 0 ? 0.062 : 0.05, n, h: 1.1,
        glow: index === 0 ? 1.2 : i % 4 === 0 ? 1 : 0.12,
        tint: index < 10 ? 0.9 : 0.25, phase: node.length() / 2.2,
      });
    }
  });
  const wired = new Set<string>();
  nodes.forEach((from, i) => {
    if (!i) return;
    nodes
      .map((to, j) => ({ j, d: from.distanceTo(to) }))
      .filter(({ j }) => j !== i && (i >= 10 || j < 10))
      .sort((a, b) => a.d - b.d)
      .slice(0, i < 10 ? 2 : 3)
      .concat(i < 10 ? [{ j: 0, d: from.length() }] : [])
      .forEach(({ j, d }) => {
        const key = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (wired.has(key)) return;
        wired.add(key);
        const to = nodes[j]!;
        const dir = to.clone().sub(from).normalize();
        const links = Math.max(3, Math.round(d / 0.115));
        for (let k = 1; k < links; k++) {
          const q = from.clone().lerp(to, k / links);
          cells.push({
            p: [q.x, q.y + 0.1, q.z], s: 0.016, n: [dir.x, dir.y, dir.z], h: 5,
            glow: 0.3, tint: 0.5, phase: q.length() / 2.2,
          });
        }
      });
  });
  return cells;
}

/** Layers of a system, floating apart, joined by columns of data. */
function cloud(): Cell[] {
  const cells: Cell[] = [];
  const r = 0.112;
  [1.95, 1.62, 1.28, 0.92].forEach((radius, layer) => {
    const y = -1.15 + layer * 0.78;
    hexGrid(radius * 2, radius * 2, r, (x, z) => {
      const d = Math.max(Math.abs(z), Math.abs(z) * 0.5 + (Math.abs(x) * HEX) / 2);
      if (d > radius * 0.9) return;
      const rim = d > radius * 0.9 - r * 1.7;
      const block = Math.sin(x * 5.1 + layer * 2) * Math.cos(z * 4.3 + layer) > 0.55;
      cells.push({
        p: [x, y + (block ? 0.06 : 0), z], s: r * 0.94, h: block ? 1.8 : 0.7,
        glow: rim ? 0.75 : block ? 0.5 : 0.02, tint: rim ? 0.15 + layer * 0.27 : 0.6, phase: layer / 4,
      });
    });
    if (layer === 3) return;
    for (let c = 0; c < 6; c++) {
      const a = (c / 6) * TAU;
      const reach = [1.28, 1.02, 0.68][layer]!;
      for (let k = 1; k < 8; k++) {
        cells.push({
          p: [Math.cos(a) * reach, y + k * 0.0975, Math.sin(a) * reach], s: 0.026, h: 2.2,
          glow: 0.9, tint: 1, phase: ((layer + k / 8) / 4) % 1,
        });
      }
    }
  });
  return cells;
}

/** Racks on a hex plan. Health checks ripple outward from the middle. */
function infra(): Cell[] {
  const cells: Cell[] = [];
  const pitch = 0.205;
  hexGrid(4.2, 4.2, pitch, (x, z) => {
    const d = Math.hypot(x, z);
    if (d > 2.05) return;
    const noise = Math.abs(Math.sin(x * 12.99 + z * 78.23) * 43758.5) % 1;
    const floors = Math.max(2, Math.round((1 - d / 2.5) * 17 * (0.55 + noise * 0.55)));
    for (let f = 0; f < floors; f++) {
      const top = f === floors - 1;
      cells.push({
        p: [x, -1.4 + f * 0.152, z], s: pitch * 0.74, h: 0.86,
        glow: top ? 1 : (f * 7 + Math.round(noise * 9)) % 5 === 0 ? 0.55 : 0.02,
        tint: top ? 0.85 : 0.15, phase: d / 2.2,
      });
    }
  });
  return cells;
}

/** Five steps up to a podium, one for each stage of the process. */
function steps(): Cell[] {
  const cells: Cell[] = [];
  const r = 0.098;
  for (let step = 0; step < 5; step++) {
    const cx = -1.9 + step * 0.95;
    const height = 0.35 + step * 0.52;
    hexGrid(0.86, 1.5, r, (x, z) => {
      cells.push({
        p: [cx + x, -1.45 + height, z], s: r * 0.94, h: 1, glow: 0.5, tint: step / 5, phase: step / 5, group: step,
      });
    });
    const floors = Math.round(height / 0.17);
    for (let f = 0; f < floors; f++) {
      hexGrid(0.86, 0.01, r, (x) => {
        cells.push({ p: [cx + x, -1.45 + f * 0.17, 0.72], s: r * 0.94, h: 1.5, glow: 0.05, tint: 0, phase: -1, group: step });
      });
      for (const side of [-1, 1]) {
        if (step < 4 && side === 1) continue;
        for (let k = -3; k < 4; k++) {
          cells.push({ p: [cx + side * 0.36, -1.45 + f * 0.17, k * 0.2], s: r * 0.94, h: 1.5, glow: 0.05, tint: 0, phase: -1, group: step });
        }
      }
    }
  }
  return cells;
}

/** A sun coming up over the podium. */
function sunrise(): Cell[] {
  const cells: Cell[] = [];
  const count = 900;
  for (let i = 0; i < count; i++) {
    const y = i / count;
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.399963;
    const n: [number, number, number] = [Math.cos(a) * r, y, Math.sin(a) * r];
    const R = 1.7;
    cells.push({
      p: [n[0] * R, n[1] * R - 1.1, n[2] * R], s: 0.074, n, h: 1.3,
      glow: 0.35 + y * 0.75, tint: 0.25 + y * 0.75, phase: 1 - y,
    });
  }
  for (let ray = 0; ray < 36; ray++) {
    const a = (ray / 35) * Math.PI;
    const long = ray % 3 === 0;
    for (let k = 0; k < (long ? 9 : 5); k++) {
      const d = 2.05 + k * 0.12;
      cells.push({
        p: [Math.cos(a) * d, Math.sin(a) * d - 1.1, 0], s: 0.036 - k * 0.0015,
        n: [Math.cos(a), Math.sin(a), 0], h: 2.2, glow: 0.8, tint: 0.5, phase: k / 13,
      });
    }
  }
  return cells;
}

const BUILDERS: Record<FormationName, () => Cell[]> = {
  emblem, field, web, automation, ai, cloud, infra, steps, sunrise,
};

/** Packs every formation into one float texture, `count` cells wide. */
export function buildFormationTexture(count: number) {
  const rows = FORMATION_ORDER.length * 3;
  const data = new Float32Array(count * rows * 4);
  FORMATION_ORDER.forEach((name, f) => {
    const rand = random(f * 97 + 11);
    const cells = BUILDERS[name]();
    // Loosely ordered by angle, so neighbours travel together and the change reads as a swirl.
    const ordered = cells
      .map((cell) => ({ cell, key: Math.atan2(cell.p[1], cell.p[0]) + rand() * 1.4 }))
      .sort((a, b) => a.key - b.key);
    // Too many cells for this device: keep an even sample and enlarge what is left.
    const keep = Math.min(1, count / cells.length);
    const grow = Math.min(1.45, 1 / Math.sqrt(keep));
    for (let i = 0; i < count; i++) {
      const spare = i >= cells.length;
      const source = spare ? Math.floor(rand() * cells.length) : Math.floor(i / keep);
      const { cell } = ordered[Math.min(source, cells.length - 1)]!;
      const n = new THREE.Vector3(...(cell.n ?? [0, 1, 0])).normalize();
      const write = (row: number, values: number[]) => data.set(values, ((f * 3 + row) * count + i) * 4);
      write(0, [...cell.p, spare ? 0 : cell.s * grow]);
      write(1, [n.x, n.y, n.z, cell.glow ?? 0]);
      write(2, [cell.phase ?? -1, cell.h ?? 1, cell.tint ?? 0, cell.group ?? -1]);
    }
  });
  const texture = new THREE.DataTexture(data, count, rows, THREE.RGBAFormat, THREE.FloatType);
  texture.needsUpdate = true;
  return texture;
}
