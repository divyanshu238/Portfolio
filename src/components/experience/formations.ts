// ═══════════════════════════════════════════════════════════
// FORMATIONS — the shapes the universe becomes
// One particle field, eight destinies. All deterministic,
// so morph targets are stable across renders.
// ═══════════════════════════════════════════════════════════

export const SEGMENTS = 7; // 8 formations → 7 morphs

export const FORMATION_COLORS = [
  '#67e8f9', // signal — first light
  '#a78bfa', // synapse — a mind waking
  '#fb923c', // forge — molten
  '#38bdf8', // machine — cold intelligence
  '#f472b6', // waveform — emotion as frequency
  '#2dd4bf', // network — living systems
  '#fcd34d', // galaxy — a civilization of victories
  '#ffd9b0', // horizon — dawn
];

function mulberry32(seed: number) {
  let t = seed >>> 0;
  return function () {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), t | 1);
    r ^= r + Math.imul(r ^ (r >>> 7), r | 61);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function onSphere(rnd: () => number, radius: number, out: number[]) {
  const u = rnd() * 2 - 1;
  const theta = rnd() * Math.PI * 2;
  const s = Math.sqrt(1 - u * u);
  out[0] = radius * s * Math.cos(theta);
  out[1] = radius * u;
  out[2] = radius * s * Math.sin(theta);
}

// ── I. THE SIGNAL — a single dense pulse in the void ──
function signal(count: number): Float32Array {
  const rnd = mulberry32(11);
  const a = new Float32Array(count * 3);
  const v = [0, 0, 0];
  for (let i = 0; i < count; i++) {
    onSphere(rnd, Math.pow(rnd(), 2.6) * 1.1, v);
    a[i * 3] = v[0];
    a[i * 3 + 1] = v[1];
    a[i * 3 + 2] = v[2];
  }
  return a;
}

// ── I→II. SYNAPSE — fragments connect, something wakes up ──
function synapse(count: number): Float32Array {
  const rnd = mulberry32(22);
  const a = new Float32Array(count * 3);
  const v = [0, 0, 0];
  const centers: number[][] = [];
  for (let c = 0; c < 28; c++) {
    onSphere(rnd, 3.2 + rnd() * 1.2, v);
    centers.push([v[0], v[1], v[2]]);
  }
  for (let i = 0; i < count; i++) {
    if (rnd() < 0.72) {
      const c = centers[Math.floor(rnd() * centers.length)];
      onSphere(rnd, Math.pow(rnd(), 1.8) * 0.85, v);
      a[i * 3] = c[0] + v[0];
      a[i * 3 + 1] = c[1] + v[1];
      a[i * 3 + 2] = c[2] + v[2];
    } else {
      onSphere(rnd, 3.0 + rnd() * 1.8, v);
      a[i * 3] = v[0];
      a[i * 3 + 1] = v[1];
      a[i * 3 + 2] = v[2];
    }
  }
  return a;
}

// ── III. THE FORGE — a recursive tree, a recursion helix, a lattice ──
function forge(count: number): Float32Array {
  const rnd = mulberry32(33);
  const a = new Float32Array(count * 3);

  // Binary tree grown recursively — data structures as living architecture
  const segs: number[] = [];
  const cum: number[] = [];
  let total = 0;
  const grow = (x: number, y: number, angle: number, len: number, depth: number) => {
    const nx = x + Math.sin(angle) * len;
    const ny = y + Math.cos(angle) * len;
    segs.push(x, y, nx, ny);
    total += len;
    cum.push(total);
    if (depth > 0) {
      grow(nx, ny, angle - 0.38 - rnd() * 0.22, len * 0.73, depth - 1);
      grow(nx, ny, angle + 0.38 + rnd() * 0.22, len * 0.73, depth - 1);
    }
  };
  grow(-2.4, -3.6, 0, 1.6, 8);

  const pickSeg = (r: number) => {
    const target = r * total;
    let lo = 0;
    let hi = cum.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (cum[mid] < target) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };

  for (let i = 0; i < count; i++) {
    const p = rnd();
    let x: number;
    let y: number;
    let z: number;
    if (p < 0.55) {
      // the tree-forest
      const s = pickSeg(rnd()) * 4;
      const t = rnd();
      x = segs[s] + (segs[s + 2] - segs[s]) * t + (rnd() - 0.5) * 0.06;
      y = segs[s + 1] + (segs[s + 3] - segs[s + 1]) * t + (rnd() - 0.5) * 0.06;
      z = (rnd() - 0.5) * 0.3;
    } else if (p < 0.8) {
      // recursion, spiralling upward
      const t = rnd();
      const ang = t * Math.PI * 7;
      x = 3.0 + Math.cos(ang) * 0.85 + (rnd() - 0.5) * 0.08;
      y = -3.4 + t * 6.8;
      z = Math.sin(ang) * 0.85 + (rnd() - 0.5) * 0.08;
    } else {
      // a crystalline lattice, mid-air
      x = -0.9 + Math.floor(rnd() * 5) * 0.55 + (rnd() - 0.5) * 0.05;
      y = 1.0 + Math.floor(rnd() * 4) * 0.55 + (rnd() - 0.5) * 0.05;
      z = -1.2 + Math.floor(rnd() * 3) * 0.55 + (rnd() - 0.5) * 0.05;
    }
    a[i * 3] = x;
    a[i * 3 + 1] = y;
    a[i * 3 + 2] = z;
  }
  return a;
}

// ── IV. THE MACHINE — CodeFixer AI as a toroidal intelligence ──
function machine(count: number): Float32Array {
  const rnd = mulberry32(44);
  const a = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const p = rnd();
    let x: number;
    let y: number;
    let z: number;
    if (p < 0.58) {
      // outer scanning ring
      const u = rnd() * Math.PI * 2;
      const vv = rnd() * Math.PI * 2;
      const tube = 0.55 * Math.sqrt(rnd());
      const R = 2.7 + tube * Math.cos(vv);
      x = R * Math.cos(u);
      z = R * Math.sin(u);
      y = tube * Math.sin(vv) * 0.9;
    } else if (p < 0.85) {
      // tilted inner gyro
      const u = rnd() * Math.PI * 2;
      const rr = 1.5 + (rnd() - 0.5) * 0.18;
      const px = Math.cos(u) * rr;
      const py = Math.sin(u) * rr;
      const tilt = 1.05;
      x = px;
      y = py * Math.cos(tilt);
      z = py * Math.sin(tilt);
    } else {
      // the core — where judgment happens
      const v = [0, 0, 0];
      onSphere(rnd, Math.pow(rnd(), 2) * 0.7, v);
      x = v[0];
      y = v[1];
      z = v[2];
    }
    a[i * 3] = x;
    a[i * 3 + 1] = y;
    a[i * 3 + 2] = z;
  }
  return a;
}

// ── V. THE WAVEFORM — MoodTunes as a dimension of sound ──
function waveform(count: number): Float32Array {
  const rnd = mulberry32(55);
  const a = new Float32Array(count * 3);
  const v = [0, 0, 0];
  for (let i = 0; i < count; i++) {
    if (rnd() < 0.82) {
      const ribbon = Math.floor(rnd() * 9);
      const x = (rnd() * 2 - 1) * 6.4;
      const env = Math.exp(-(x * x) / 16);
      a[i * 3] = x + (rnd() - 0.5) * 0.05;
      a[i * 3 + 1] = Math.sin(x * 1.35 + ribbon * 0.8) * 2.1 * env + (ribbon - 4) * 0.16 + (rnd() - 0.5) * 0.05;
      a[i * 3 + 2] = (ribbon - 4) * 0.62 + (rnd() - 0.5) * 0.05;
    } else {
      // stray notes drifting in the dark
      onSphere(rnd, 4.5 + rnd() * 2.5, v);
      a[i * 3] = v[0];
      a[i * 3 + 1] = v[1];
      a[i * 3 + 2] = v[2];
    }
  }
  return a;
}

// ── VI. THE NETWORK — a planet of systems, arcs between nodes ──
function network(count: number): Float32Array {
  const rnd = mulberry32(66);
  const a = new Float32Array(count * 3);
  const v = [0, 0, 0];

  const NODES = 200;
  const nodes = new Float32Array(NODES * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let k = 0; k < NODES; k++) {
    const yy = 1 - (k / (NODES - 1)) * 2;
    const rad = Math.sqrt(1 - yy * yy);
    const th = golden * k;
    nodes[k * 3] = Math.cos(th) * rad * 3.1;
    nodes[k * 3 + 1] = yy * 3.1;
    nodes[k * 3 + 2] = Math.sin(th) * rad * 3.1;
  }

  const arcs: number[] = [];
  let guard = 0;
  while (arcs.length < 56 * 9 && guard < 600) {
    guard++;
    const ai = Math.floor(rnd() * NODES) * 3;
    const bi = Math.floor(rnd() * NODES) * 3;
    const mx = (nodes[ai] + nodes[bi]) / 2;
    const my = (nodes[ai + 1] + nodes[bi + 1]) / 2;
    const mz = (nodes[ai + 2] + nodes[bi + 2]) / 2;
    const ml = Math.hypot(mx, my, mz);
    if (ml < 0.6) continue;
    const s = 4.4 / ml;
    arcs.push(nodes[ai], nodes[ai + 1], nodes[ai + 2], nodes[bi], nodes[bi + 1], nodes[bi + 2], mx * s, my * s, mz * s);
  }
  const nArcs = arcs.length / 9;

  for (let i = 0; i < count; i++) {
    const p = rnd();
    if (p < 0.5) {
      const k = Math.floor(rnd() * NODES) * 3;
      onSphere(rnd, Math.pow(rnd(), 1.5) * 0.12, v);
      a[i * 3] = nodes[k] + v[0];
      a[i * 3 + 1] = nodes[k + 1] + v[1];
      a[i * 3 + 2] = nodes[k + 2] + v[2];
    } else if (p < 0.85 && nArcs > 0) {
      const k = Math.floor(rnd() * nArcs) * 9;
      const t = rnd();
      const q0 = (1 - t) * (1 - t);
      const q1 = 2 * (1 - t) * t;
      const q2 = t * t;
      a[i * 3] = q0 * arcs[k] + q1 * arcs[k + 6] + q2 * arcs[k + 3] + (rnd() - 0.5) * 0.04;
      a[i * 3 + 1] = q0 * arcs[k + 1] + q1 * arcs[k + 7] + q2 * arcs[k + 4] + (rnd() - 0.5) * 0.04;
      a[i * 3 + 2] = q0 * arcs[k + 2] + q1 * arcs[k + 8] + q2 * arcs[k + 5] + (rnd() - 0.5) * 0.04;
    } else {
      onSphere(rnd, 4.6 + rnd() * 0.8, v);
      a[i * 3] = v[0];
      a[i * 3 + 1] = v[1];
      a[i * 3 + 2] = v[2];
    }
  }
  return a;
}

// ── VII. THE GALAXY — a civilization of victories, expanding ──
function galaxy(count: number): Float32Array {
  const rnd = mulberry32(77);
  const a = new Float32Array(count * 3);
  const v = [0, 0, 0];
  const arms = 3;
  const tilt = 0.9;
  const ct = Math.cos(tilt);
  const st = Math.sin(tilt);
  for (let i = 0; i < count; i++) {
    let x: number;
    let y: number;
    let z: number;
    if (rnd() < 0.15) {
      onSphere(rnd, Math.pow(rnd(), 1.6) * 0.9, v);
      x = v[0];
      y = v[1] * 0.6;
      z = v[2];
    } else {
      const r = Math.pow(rnd(), 0.55) * 7.2;
      const arm = Math.floor(rnd() * arms);
      const angle = (arm / arms) * Math.PI * 2 + r * 0.5 + (rnd() - 0.5) * 0.4;
      x = Math.cos(angle) * r;
      z = Math.sin(angle) * r;
      y = (rnd() - 0.5) * (0.55 * Math.exp(-r / 4) + 0.06);
    }
    a[i * 3] = x;
    a[i * 3 + 1] = y * ct - z * st;
    a[i * 3 + 2] = y * st + z * ct;
  }
  return a;
}

// ── VIII. THE HORIZON — a ground, a sky, a rising dawn ──
function horizon(count: number): Float32Array {
  const rnd = mulberry32(88);
  const a = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const p = rnd();
    let x: number;
    let y: number;
    let z: number;
    if (p < 0.55) {
      z = 2 - Math.pow(rnd(), 0.7) * 22;
      x = (rnd() * 2 - 1) * (6 + (2 - z) * 0.55);
      y = -1.8 + (rnd() - 0.5) * 0.12;
    } else if (p < 0.85) {
      x = (rnd() * 2 - 1) * 16;
      y = 0.2 + Math.pow(rnd(), 1.4) * 8;
      z = -4 - rnd() * 16;
    } else {
      const ang = rnd() * Math.PI;
      const r = Math.sqrt(rnd()) * 1.9;
      x = Math.cos(ang) * r * 1.4;
      y = -1.7 + Math.abs(Math.sin(ang)) * r;
      z = -14;
    }
    a[i * 3] = x;
    a[i * 3 + 1] = y;
    a[i * 3 + 2] = z;
  }
  return a;
}

export function buildFormations(count: number): Float32Array[] {
  return [signal(count), synapse(count), forge(count), machine(count), waveform(count), network(count), galaxy(count), horizon(count)];
}

// Line segments between nearby points of a formation (the synapses)
export function buildLinks(points: Float32Array, maxSegments: number, maxDist: number, seed: number): Float32Array {
  const rnd = mulberry32(seed);
  const n = points.length / 3;
  const out: number[] = [];
  const maxD2 = maxDist * maxDist;
  let attempts = 0;
  while (out.length / 6 < maxSegments && attempts < maxSegments * 80) {
    attempts++;
    const i = Math.floor(rnd() * n) * 3;
    const j = Math.floor(rnd() * n) * 3;
    const dx = points[i] - points[j];
    const dy = points[i + 1] - points[j + 1];
    const dz = points[i + 2] - points[j + 2];
    const d2 = dx * dx + dy * dy + dz * dz;
    if (d2 > 0.05 && d2 < maxD2) {
      out.push(points[i], points[i + 1], points[i + 2], points[j], points[j + 1], points[j + 2]);
    }
  }
  return new Float32Array(out);
}
