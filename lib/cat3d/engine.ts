// Draws the 3D Jompt cat with plain WebGL (no 3D library: one small model, one shader).
// The model comes from scripts/cat3d/build.mjs. Y is up and the cat faces +Z.
import { CAT_PARTS, CAT_SCALE } from "./model";

export type CatPose = {
  yaw: number; // head turn, radians (+ = the visitor's right)
  pitch: number; // head tilt, radians (+ = down)
  roll: number;
  eyeX: number; // eyes slide a little, model units
  eyeY: number;
  blink: number; // 0 open .. 1 closed
  happy: number; // 0 .. 1: closed eyes curve up
  squash: number; // breathing and hops: + = flatter and wider
  lift: number; // hop height, model units
  paw: number; // -1 .. 1: which paw taps (left or right); past 1 it is raised to wave
  x: number; // step to the side, model units
  spin: number; // the whole cat turning round, radians
  wink: number; // -1 .. 1: closes only the left (-) or right (+) eye
};

export const REST: CatPose = { yaw: 0, pitch: 0, roll: 0, eyeX: 0, eyeY: 0, blink: 0, happy: 0, squash: 0, lift: 0, paw: 0, x: 0, spin: 0, wink: 0 };

type Part = { name: string; kind: "fur" | "eye" | "nose" | "paw"; offset: number[]; center: number[]; half: number; count: number; pos: WebGLBuffer; nor: WebGLBuffer; idx: WebGLBuffer };

function bytes(b64: string): Int16Array {
  const raw = atob(b64);
  const out = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return new Int16Array(out.buffer);
}
// The numbers are stored as the steps from the one `stride` places earlier (16-bit wrap).
function unstep(steps: Int16Array, stride: number): Int16Array {
  const out = new Int16Array(steps.length);
  for (let i = 0; i < steps.length; i++) out[i] = steps[i] + (i >= stride ? out[i - stride] : 0);
  return out;
}

function normals(pos: Float32Array, idx: Uint16Array): Float32Array {
  const n = new Float32Array(pos.length);
  for (let i = 0; i < idx.length; i += 3) {
    const a = idx[i] * 3, b = idx[i + 1] * 3, c = idx[i + 2] * 3;
    const ux = pos[b] - pos[a], uy = pos[b + 1] - pos[a + 1], uz = pos[b + 2] - pos[a + 2];
    const vx = pos[c] - pos[a], vy = pos[c + 1] - pos[a + 1], vz = pos[c + 2] - pos[a + 2];
    const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
    for (const v of [a, b, c]) {
      n[v] += x;
      n[v + 1] += y;
      n[v + 2] += z;
    }
  }
  for (let i = 0; i < n.length; i += 3) {
    const l = Math.hypot(n[i], n[i + 1], n[i + 2]) || 1;
    n[i] /= l;
    n[i + 1] /= l;
    n[i + 2] /= l;
  }
  return n;
}

const VERTEX = `
attribute vec3 aPos;
attribute vec3 aNor;
uniform mat4 uProj;
uniform mat4 uModel;
uniform vec3 uCenter;
uniform float uHalf;
uniform float uBlink;
uniform float uHappy;
varying vec3 vNor;
varying vec3 vPos;
void main() {
  vec3 p = aPos;
  // Eyelids: the eye flattens into a line; when happy the line bends into an arc.
  float shut = max(uBlink, uHappy);
  if (uHalf > 0.0 && shut > 0.0) {
    p.y = uCenter.y + (p.y - uCenter.y) * mix(1.0, 0.16, shut);
    float u = (p.x - uCenter.x) / uHalf;
    p.y += uHappy * 0.07 * (1.0 - u * u) - uHappy * 0.02;
    p.z += 0.012 * shut;
  }
  vec4 w = uModel * vec4(p, 1.0);
  vPos = w.xyz;
  vNor = mat3(uModel) * aNor;
  gl_Position = uProj * w;
}`;

const FRAGMENT = `
precision mediump float;
uniform vec3 uColor;
uniform float uLight; // 1 for the white parts
uniform vec3 uEye;
varying vec3 vNor;
varying vec3 vPos;
void main() {
  vec3 n = normalize(vNor);
  vec3 v = normalize(uEye - vPos);
  vec3 r = reflect(-v, n);
  vec3 key = normalize(vec3(-0.55, 0.75, 0.55));
  vec3 fill = normalize(vec3(0.85, 0.05, 0.35));
  float kd = max(dot(n, key), 0.0);
  float fd = max(dot(n, fill), 0.0);
  vec3 col;
  if (uLight > 0.5) {
    col = uColor * (0.8 + 0.2 * kd + 0.06 * n.y);
  } else {
    // A glossy vinyl toy in a white room.
    col = uColor * (0.75 + 0.9 * kd + 0.35 * fd);
    col += vec3(0.055, 0.056, 0.062) * (n.y * 0.5 + 0.5);
    float soft = smoothstep(0.62, 0.98, dot(r, key)); // softbox
    float spot = pow(max(dot(r, key), 0.0), 90.0);
    float side = smoothstep(0.80, 0.99, dot(r, normalize(vec3(0.9, 0.15, 0.25))));
    float floorLight = smoothstep(0.35, 1.0, -r.y);
    float rim = pow(1.0 - max(dot(n, v), 0.0), 3.0);
    col += soft * 0.16 + spot * 0.5 + side * 0.10;
    col += floorLight * 0.07;
    col += rim * mix(0.16, 0.46, clamp(n.y * 0.5 + 0.5, 0.0, 1.0));
  }
  gl_FragColor = vec4(col, 1.0);
}`;

// Column-major 4x4 helpers: just what is needed here.
type M = number[];
const mul = (a: M, b: M): M => {
  const o = new Array<number>(16);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
  return o;
};
const move = (x: number, y: number, z: number): M => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1];
const scale = (x: number, y: number, z: number): M => [x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1];
const rotX = (a: number): M => [1, 0, 0, 0, 0, Math.cos(a), Math.sin(a), 0, 0, -Math.sin(a), Math.cos(a), 0, 0, 0, 0, 1];
const rotY = (a: number): M => [Math.cos(a), 0, -Math.sin(a), 0, 0, 1, 0, 0, Math.sin(a), 0, Math.cos(a), 0, 0, 0, 0, 1];
const rotZ = (a: number): M => [Math.cos(a), Math.sin(a), 0, 0, -Math.sin(a), Math.cos(a), 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];

// What the camera sees, in model units: the cat from paws to ear tips, with room to turn and hop.
export const VIEW = { height: 2.5, width: 2.6, centerY: 0.07 };
const DISTANCE = 9;

export type CatView = { draw(pose: CatPose): void; resize(): void; destroy(): void };

export function createCatView(canvas: HTMLCanvasElement): CatView | null {
  const gl = canvas.getContext("webgl", { antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: "low-power" });
  if (!gl) return null;

  const shader = (type: number, source: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, source);
    gl.compileShader(s);
    return s;
  };
  const program = gl.createProgram()!;
  gl.attachShader(program, shader(gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const at = (name: string) => gl.getUniformLocation(program, name);
  const u = { proj: at("uProj"), model: at("uModel"), center: at("uCenter"), half: at("uHalf"), blink: at("uBlink"), happy: at("uHappy"), color: at("uColor"), light: at("uLight"), eye: at("uEye") };
  const aPos = gl.getAttribLocation(program, "aPos");
  const aNor = gl.getAttribLocation(program, "aNor");
  gl.enableVertexAttribArray(aPos);
  gl.enableVertexAttribArray(aNor);

  const buffer = (target: number, data: ArrayBufferView) => {
    const b = gl.createBuffer()!;
    gl.bindBuffer(target, b);
    gl.bufferData(target, data, gl.STATIC_DRAW);
    return b;
  };
  const parts: Part[] = CAT_PARTS.map((src) => {
    const q = unstep(bytes(src.pos), 3);
    const pos = new Float32Array(q.length);
    for (let i = 0; i < q.length; i++) pos[i] = q[i] / CAT_SCALE;
    const idx = new Uint16Array(unstep(bytes(src.idx), 1).buffer);
    const lo = [Infinity, Infinity, Infinity];
    const hi = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < pos.length; i++) {
      lo[i % 3] = Math.min(lo[i % 3], pos[i]);
      hi[i % 3] = Math.max(hi[i % 3], pos[i]);
    }
    const kind = src.name === "body" ? "fur" : src.name.startsWith("eye") ? "eye" : src.name.startsWith("paw") ? "paw" : "nose";
    return {
      name: src.name,
      kind,
      offset: src.offset,
      center: [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2],
      half: kind === "eye" ? (hi[0] - lo[0]) / 2 : 0,
      count: idx.length,
      pos: buffer(gl.ARRAY_BUFFER, pos),
      nor: buffer(gl.ARRAY_BUFFER, normals(pos, idx)),
      idx: buffer(gl.ELEMENT_ARRAY_BUFFER, idx),
    };
  });

  let projection: M = [];
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl.viewport(0, 0, w, h);
    const aspect = w / h;
    const halfH = Math.max(VIEW.height / 2, VIEW.width / 2 / aspect);
    const near = 1, far = 30, t = (halfH / DISTANCE) * near, r = t * aspect;
    const frustum: M = [near / r, 0, 0, 0, 0, near / t, 0, 0, 0, 0, -(far + near) / (far - near), -1, 0, 0, (-2 * far * near) / (far - near), 0];
    projection = mul(frustum, move(0, -VIEW.centerY, -DISTANCE));
  };
  resize();

  const draw = (p: CatPose) => {
    gl.clearColor(0, 0, 0, 0);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.CULL_FACE);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniformMatrix4fv(u.proj, false, projection);
    gl.uniform3f(u.eye, 0, VIEW.centerY, DISTANCE);

    // Head: squash about the chin, then turn about a point low in the head.
    const chin = -0.88, neck = -0.25;
    // A step to the side or a full turn takes the paws along.
    const world = mul(move(p.x, 0, 0), rotY(p.spin));
    const head = [world, move(0, p.lift, 0), move(0, chin, 0), scale(1 + p.squash * 0.6, 1 - p.squash, 1 + p.squash * 0.4), move(0, neck - chin, 0), rotZ(p.roll), rotY(p.yaw), rotX(p.pitch), move(0, -neck, 0)].reduce(mul);

    for (const part of parts) {
      let model = head;
      if (part.kind === "eye" || part.kind === "nose") {
        const k = part.kind === "eye" ? 1 : 0.4;
        model = mul(head, move(p.eyeX * k, p.eyeY * k, Math.hypot(p.eyeX, p.eyeY) * 0.25 * k));
      }
      if (part.kind === "paw") {
        const side = part.name === "pawL" ? -1 : 1;
        const tap = Math.max(0, p.paw * side);
        const out = Math.max(0, tap - 1) * 0.16 * side; // a raised paw swings outwards
        model = [world, move(p.yaw * 0.06 + out, tap * 0.16, tap * 0.08), move(part.offset[0], part.offset[1], part.offset[2])].reduce(mul);
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, part.pos);
      gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, part.nor);
      gl.vertexAttribPointer(aNor, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, part.idx);
      gl.uniformMatrix4fv(u.model, false, model);
      gl.uniform3f(u.center, part.center[0], part.center[1], part.center[2]);
      gl.uniform1f(u.half, part.half);
      const wink = part.name === "eyeL" ? -p.wink : part.name === "eyeR" ? p.wink : 0;
      gl.uniform1f(u.blink, p.blink);
      gl.uniform1f(u.happy, Math.max(p.happy, wink));
      const white = part.kind === "eye" || part.kind === "nose";
      gl.uniform1f(u.light, white ? 1 : 0);
      if (white) gl.uniform3f(u.color, 0.99, 0.99, 0.98);
      else gl.uniform3f(u.color, 0.066, 0.066, 0.07);
      gl.drawElements(gl.TRIANGLES, part.count, gl.UNSIGNED_SHORT, 0);
    }
  };

  return {
    draw,
    resize,
    destroy: () => {
      for (const part of parts) {
        gl.deleteBuffer(part.pos);
        gl.deleteBuffer(part.nor);
        gl.deleteBuffer(part.idx);
      }
      gl.deleteProgram(program);
    },
  };
}
