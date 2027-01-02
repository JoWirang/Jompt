// Builds the 3D Jompt cat from the flat logo with Sculta (https://github.com/wrong-nebula/sculta).
//
//   node scripts/cat3d/build.mjs            writes lib/cat3d/model.ts
//   node scripts/cat3d/build.mjs --glb x    also keeps the .glb (for other uses of the model)
//
// The head is the logo's own outline "inflated" front and back, so seen from the front it is the logo.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const svg = fs.readFileSync(path.join(root, "public/brand/jompt-cat.svg"), "utf8");

// ---- the logo as polygons ------------------------------------------------------
const tokens = svg.match(/ d="([^"]+)"/)[1].match(/[MCLZ]|-?\d*\.?\d+/g);
const loops = []; // 0 = head, 1 = nose, 2 = left eye, 3 = right eye
{
  let i = 0, cmd = "", p = [0, 0], cur = [];
  const num = () => parseFloat(tokens[i++]);
  while (i < tokens.length) {
    if (/[MCLZ]/.test(tokens[i])) cmd = tokens[i++];
    if (cmd === "M") { p = [num(), num()]; cur = [p]; loops.push(cur); cmd = "L"; }
    else if (cmd === "L") { p = [num(), num()]; cur.push(p); }
    else if (cmd === "C") {
      const a = [num(), num()], b = [num(), num()], c = [num(), num()], s = p;
      for (let k = 1; k <= 4; k++) {
        const t = k / 4, u = 1 - t;
        cur.push([0, 1].map((j) => u * u * u * s[j] + 3 * u * u * t * a[j] + 3 * u * t * t * b[j] + t * t * t * c[j]));
      }
      p = c;
    } else if (cmd === "Z") cmd = "";
  }
}
const CX = 104.5, CY = 122; // centre of the inflation, in logo units
const toXZ = ([x, y]) => [(x - CX) / 100, (CY - y) / 100];
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const area = (r) => r.reduce((a, p, i) => a + p[0] * r[(i + 1) % r.length][1] - r[(i + 1) % r.length][0] * p[1], 0) / 2;
const centroid = (r) => r.reduce((a, p) => [a[0] + p[0] / r.length, a[1] + p[1] / r.length], [0, 0]);
function resample(pts, n) {
  const ring = dist(pts[0], pts.at(-1)) < 1e-3 ? pts.slice(0, -1) : pts.slice();
  ring.push(ring[0]);
  const len = [0];
  for (let i = 1; i < ring.length; i++) len.push(len[i - 1] + dist(ring[i - 1], ring[i]));
  const out = [];
  for (let k = 0, j = 1; k < n; k++) {
    const t = (len.at(-1) * k) / n;
    while (len[j] < t) j++;
    const f = (t - len[j - 1]) / (len[j] - len[j - 1] || 1);
    out.push([0, 1].map((c) => ring[j - 1][c] + f * (ring[j][c] - ring[j - 1][c])));
  }
  return out;
}
const smooth = (ring, times) => {
  let r = ring;
  for (let t = 0; t < times; t++) r = r.map((p, i) => [0, 1].map((c) => (r.at(i - 1)[c] + 2 * p[c] + r[(i + 1) % r.length][c]) / 4));
  return r;
};
const ccw = (r) => (area(r) < 0 ? r.slice().reverse() : r);
const f = (v) => +v.toFixed(4);
const points = (ring) => `[${ring.map(([x, z]) => `(${f(x)},${f(z)})`).join(",")}]`;

// ---- head: rings of the outline stacked front to back --------------------------
const outline = ccw(smooth(resample(loops[0].map(toXZ), 132), 2));
const round = smooth(outline, 240); // towards the middle the rings get rounder, so the ear notch leaves no creases
const ringAt = (s) => { const k = s ** 5; return outline.map((p, i) => [0, 1].map((c) => s * (k * p[c] + (1 - k) * round[i][c]))); };
const DEPTH_FRONT = 0.64, DEPTH_BACK = 0.56, PUFF = 2.3, STEPS = 17;
const depth = (s, d) => d * Math.max(0, 1 - s ** PUFF) ** (1 / PUFF);
const scaleAt = (i) => Math.max(0.06, Math.sin(((i / STEPS) * Math.PI) / 2) ** 0.75);
const levels = [];
for (let i = 0; i <= STEPS; i++) levels.push([-depth(scaleAt(i), DEPTH_BACK), scaleAt(i)]);
for (let i = STEPS - 1; i >= 0; i--) levels.push([depth(scaleAt(i), DEPTH_FRONT), scaleAt(i)]);
// loft stacks along Z, so the head is built lying on its back and then stood up.
const head = `body = loft([${levels.map(([d, s]) => `(${f(d)},${points(ringAt(s))})`).join(",")}], t=0) | rot(90, 0, 0) | mat("fur", color=(0.09,0.09,0.09), roughness=0.5)`;

// ---- face: low domes over the logo's holes, projected onto the head -------------
function patch(name, loop, n, height) {
  const ring = ccw(smooth(resample(loops[loop].map(toXZ), n), 2));
  const c = centroid(ring);
  const lv = [[0, 1], ...[0.96, 0.85, 0.66, 0.4, 0.08].map((s) => [height * Math.sqrt(1 - s * s), s])];
  const sections = lv.map(([d, s]) => `(${f(d)},${points(ring.map(([x, z]) => [c[0] + (x - c[0]) * s, c[1] + (z - c[1]) * s]))})`);
  return `${name} = loft([${sections.join(",")}], t=0) | rot(90, 0, 0) | map_surface(body, mode="project", dir="front", offset=0.006) | mat("white", color=(0.98,0.98,0.97), roughness=0.25)`;
}
// ---- paws: a soft pad with three toes, melted together --------------------------
const paw = (name, x) => `
_${name}p = ellipsoid(0.2, 0.17, 0.15)
_${name}t = ellipsoid(0.072, 0.085, 0.085) | move(-0.115, -0.08, -0.06)
_${name}u = ellipsoid(0.076, 0.095, 0.09) | move(0, -0.1, -0.07)
_${name}v = ellipsoid(0.072, 0.085, 0.085) | move(0.115, -0.08, -0.06)
_${name}a = smooth_add(_${name}p, _${name}t, 0.035, voxel_size=0.022)
_${name}b = smooth_add(_${name}a, _${name}u, 0.035, voxel_size=0.022)
${name} = smooth_add(_${name}b, _${name}v, 0.035, voxel_size=0.022) | move(${x}, -0.5, -0.8) | mat("paw", color=(0.09,0.09,0.09), roughness=0.5)`;

const script = [head, patch("eyeL", 2, 36, 0.035), patch("eyeR", 3, 36, 0.035), patch("nose", 1, 30, 0.03), paw("pawL", -0.46), paw("pawR", 0.46)].join("\n") + "\n";

// ---- run Sculta ----------------------------------------------------------------
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "cat3d-"));
fs.writeFileSync(path.join(tmp, "cat.sculta"), script);
const glbPath = path.join(tmp, "cat.glb");
console.log(execFileSync(process.execPath, [path.join(root, "node_modules/sculta-3d/bin/sculta.mjs"), "eval", "--strict", "--smooth", "80", "--scene", "--out", glbPath, path.join(tmp, "cat.sculta")], { encoding: "utf8" }));
const keep = process.argv.indexOf("--glb");
if (keep > 0) fs.copyFileSync(glbPath, process.argv[keep + 1]);

// ---- .glb -> a compact module (16-bit positions and indices) -----------------
const glb = fs.readFileSync(glbPath);
const jsonLength = glb.readUInt32LE(12);
const gltf = JSON.parse(glb.subarray(20, 20 + jsonLength));
const bin = glb.subarray(20 + jsonLength + 8);
function read(index) {
  const a = gltf.accessors[index], v = gltf.bufferViews[a.bufferView];
  const size = { SCALAR: 1, VEC3: 3 }[a.type];
  const bytes = { 5123: 2, 5125: 4, 5126: 4 }[a.componentType];
  const start = (v.byteOffset || 0) + (a.byteOffset || 0), stride = v.byteStride || size * bytes;
  const out = [];
  for (let i = 0; i < a.count; i++)
    for (let j = 0; j < size; j++) {
      const o = start + i * stride + j * bytes;
      out.push(a.componentType === 5126 ? bin.readFloatLE(o) : a.componentType === 5125 ? bin.readUInt32LE(o) : bin.readUInt16LE(o));
    }
  return out;
}
const SCALE = 24000; // model units are about -1.2..1.2
const b64 = (typed) => Buffer.from(typed.buffer).toString("base64");
// Neighbouring numbers are close to each other, so storing the steps between them compresses far better.
// Normals are left out: the page works them out from the triangles.
const steps = (values, stride) => Int16Array.from(values, (v, i) => v - (values[i - stride] ?? 0)); // wraps at 16 bits
const parts = gltf.nodes.map((node) => {
  const prim = gltf.meshes[node.mesh].primitives[0];
  const idx = read(prim.indices);
  const pos = read(prim.attributes.POSITION).map((x) => Math.round(x * SCALE));
  if (pos.length / 3 > 65535) throw new Error(`${node.name}: too many vertices for 16-bit indices`);
  return { name: node.name, offset: node.translation ?? [0, 0, 0], pos: b64(steps(pos, 3)), idx: b64(steps(idx, 1)) };
});
fs.writeFileSync(
  path.join(root, "lib/cat3d/model.ts"),
  `// Generated by scripts/cat3d/build.mjs with Sculta. Do not edit by hand.
export const CAT_SCALE = ${SCALE};
export const CAT_PARTS: { name: string; offset: number[]; pos: string; idx: string }[] = ${JSON.stringify(parts)};
`,
);
fs.rmSync(tmp, { recursive: true, force: true });
console.log("wrote lib/cat3d/model.ts", Math.round(fs.statSync(path.join(root, "lib/cat3d/model.ts")).size / 1024), "KB");
