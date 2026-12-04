// Live survey field: a procedural deep field (WebGL2) with a drifting thin-lens
// gravitational lens and pointer parallax.
//
// Frame budget: galaxies are drawn once per resize into three layer textures
// (far, mid, near). Each animation frame only runs one full-screen composite pass
// that offsets the layers for parallax and bends the far and mid layers through
// the lens. Uniforms are written directly; nothing in the DOM changes per frame.
//
// It never starts under prefers-reduced-motion, without WebGL2, with Save-Data on,
// or on devices reporting under 4 GB of memory. The still image underneath stays.

type Rect = { x: number; y: number; w: number; h: number };
type Instance = [cx: number, cy: number, size: number, ratio: number, rot: number, type: number, warm: number, bright: number, seed: number];

const STRIDE = 9;
const DPR_CAP = 1.5;
const SCALES = [0.75, 0.625, 0.5];
const SLOW_FRAME_MS = 20;

const QUAD_VS = `#version 300 es
in vec2 aCorner;
in vec4 aA; // cx, cy, size, ratio
in vec4 aB; // rot, type, warm, bright
in float aSeed;
uniform vec2 uRes;
out vec2 vP;
flat out vec4 vB;
flat out float vRatio;
flat out float vSeed;
void main() {
  vP = aCorner;
  vB = aB;
  vRatio = aA.w;
  vSeed = aSeed;
  float c = cos(aB.x), s = sin(aB.x);
  vec2 l = aCorner * aA.z;
  vec2 pos = aA.xy + vec2(c * l.x - s * l.y, s * l.x + c * l.y);
  vec2 clip = pos / uRes * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
}`;

const QUAD_FS = `#version 300 es
precision highp float;
in vec2 vP;
flat in vec4 vB;
flat in float vRatio;
flat in float vSeed;
out vec4 o;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
void main() {
  float type = vB.y, warm = vB.z, bright = vB.w;
  vec2 p = vP;
  vec3 col;
  float a;
  if (type > 3.5) {
    // Star: core, halo and six diffraction spikes.
    float r = length(p);
    float core = exp(-r * r * 220.0);
    float halo = exp(-r * 10.0) * 0.18;
    float spikes = 0.0;
    for (int k = 0; k < 3; k++) {
      float ang = float(k) * 1.0471976 + 0.5236;
      vec2 d = vec2(cos(ang), sin(ang));
      float along = abs(dot(p, d));
      float across = abs(dot(p, vec2(-d.y, d.x)));
      spikes += exp(-across * 180.0) * exp(-along * 3.4);
    }
    a = (core + halo + spikes * 0.5) * bright;
    col = mix(vec3(0.78, 0.86, 1.0), vec3(1.0, 0.86, 0.7), warm) * a;
  } else {
    vec2 q = vec2(p.x, p.y / max(vRatio, 0.08));
    float r = length(q);
    float th = atan(q.y, q.x);
    float bulge = exp(-pow(r / 0.09, 0.5) * 2.3);
    float disk = exp(-r / 0.2);
    if (type < 0.5) {
      // Spiral: Sersic-like bulge, exponential disk, two logarithmic arms, clumpy knots.
      float pitch = 3.0 + vSeed * 1.8;
      float arms = pow(0.5 + 0.5 * cos(2.0 * (th - log(r + 0.02) * pitch) + vSeed * 6.2832), 2.4);
      float knots = smoothstep(0.6, 0.95, noise(q * 20.0 + vSeed * 37.0)) * arms;
      float d = disk * (0.25 + arms);
      col = vec3(1.0, 0.86, 0.66) * bulge * 1.5 + vec3(0.72, 0.82, 1.0) * d * 0.95 + vec3(1.0, 0.72, 0.58) * knots * disk * 1.3;
      a = bulge * 1.5 + d + knots * disk;
    } else if (type < 1.5) {
      // Elliptical: smooth de Vaucouleurs-like profile, warm.
      float s = exp(-pow(r / 0.14, 0.5) * 2.7);
      col = vec3(1.0, 0.8, 0.58) * s * 1.4;
      a = s * 1.4;
    } else if (type < 2.5) {
      // Edge-on disk with a dust lane across the midplane.
      float lane = 1.0 - 0.88 * exp(-pow(p.y / 0.03, 2.0)) * smoothstep(0.75, 0.05, abs(p.x));
      float s = (bulge * 1.3 + disk) * lane;
      col = mix(vec3(0.74, 0.83, 1.0), vec3(1.0, 0.84, 0.62), bulge / (bulge + disk + 1e-3)) * s;
      a = s;
    } else {
      // Irregular: clumpy, no clear center.
      float n = noise(q * 6.0 + vSeed * 19.0) * noise(q * 14.0 + vSeed * 7.0);
      float s = exp(-r / 0.3) * n * 2.6;
      col = vec3(0.82, 0.86, 1.0) * s;
      a = s;
    }
    float edge = smoothstep(1.0, 0.6, length(p));
    col *= mix(vec3(0.86, 0.92, 1.06), vec3(1.14, 0.94, 0.76), warm) * edge * bright;
    a *= edge * bright;
  }
  o = vec4(col, min(a, 1.0));
}`;

const COMP_VS = `#version 300 es
in vec2 aCorner;
out vec2 vUv;
void main() {
  vUv = aCorner * 0.5 + 0.5;
  vUv.y = 1.0 - vUv.y;
  gl_Position = vec4(aCorner, 0.0, 1.0);
}`;

const COMP_FS = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 o;
uniform sampler2D uL0, uL1, uL2;
uniform vec2 uRes;      // canvas px
uniform vec2 uLayer;    // layer texture px (canvas + 2 * margin)
uniform float uMargin;
uniform vec2 uPar;      // parallax offset, px
uniform vec2 uLens;     // lens position, px
uniform float uThetaE;  // Einstein radius, px (0 = no lens)
uniform float uTime;
uniform float uTile;     // 1 = seamless tile: flat ground, no twinkle
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
// Layers were drawn top-down into a bottom-left-origin texture, so flip v when sampling.
vec3 layer(sampler2D t, vec2 px) {
  vec2 uv = (px + uMargin) / uLayer;
  return texture(t, vec2(uv.x, 1.0 - uv.y)).rgb;
}
void main() {
  vec2 px = vUv * uRes;
  // Thin-lens point mass: beta = theta - thetaE^2 (theta - L) / |theta - L|^2
  vec2 d = px - uLens;
  vec2 beta = px - uThetaE * uThetaE * d / (dot(d, d) + 1.0);
  vec3 far = layer(uL0, beta - uPar * 0.45);
  vec3 mid = layer(uL1, beta);
  vec3 near = layer(uL2, px + uPar);
  float twinkle = mix(0.8 + 0.2 * noise(px * 0.018 + vec2(uTime * 0.31, uTime * 0.23)), 1.0, uTile);
  vec2 c = vUv - vec2(0.68, 0.38);
  vec3 vignette = mix(vec3(0.043, 0.059, 0.11), vec3(0.016, 0.024, 0.043), smoothstep(0.0, 0.75, length(c * vec2(1.4, 1.0))));
  vec3 ground = mix(vignette, vec3(0.016, 0.024, 0.043), uTile);
  o = vec4(ground + far * twinkle + mid + near, 1.0);
}`;

function rng(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

// Uneven galaxy density across a w×h field, periodic in both directions so a tile stays
// seamless. Returns a multiplier m(x, y): gentle variation around 1 (about 0.7 to 1.25) from
// whole-number-frequency waves, plus a few soft voids that drop to about 0.15 at their centers.
// Capped at 1.25 so no patch gets crowded.
// `boost` lifts a few soft clusters above the base density (boost 4 at density 1/8 gives about 1/2
// inside a cluster); everything else stays at the base. Voids thin a patch out further.
function densityMap(seed: number, w: number, h: number, boost = 1) {
  const r = rng(seed);
  const waves = [
    { fx: 1, fy: 1, a: 0.14 },
    { fx: 2, fy: 1, a: 0.1 },
    { fx: 1, fy: 3, a: 0.08 },
  ].map((wv) => ({ ...wv, fx: r() < 0.5 ? wv.fx : -wv.fx, phase: r() * Math.PI * 2 }));
  const voidCount = boost > 1 ? 1 + Math.floor(r() * 2) : 2 + Math.floor(r() * 2);
  const radius = Math.min(w, h) * (0.11 + r() * 0.05);
  const voids = Array.from({ length: voidCount }, () => ({ x: r() * w, y: r() * h, rad: radius * (0.8 + r() * 0.5) }));
  const clusterCount = boost > 1 ? 2 + Math.floor(r() * 2) : 0;
  const clusterRad = Math.min(w, h) * 0.23;
  const clusters = Array.from({ length: clusterCount }, () => ({ x: r() * w, y: r() * h, rad: clusterRad * (0.75 + r() * 0.5) }));
  const smooth = (t: number) => t * t * (3 - 2 * t);
  // Distance on the torus, so voids and clusters wrap across tile edges.
  const torus = (x: number, y: number, px: number, py: number) => {
    let dx = Math.abs(x - px);
    let dy = Math.abs(y - py);
    dx = Math.min(dx, w - dx);
    dy = Math.min(dy, h - dy);
    return Math.hypot(dx, dy);
  };
  return (x: number, y: number) => {
    let m = 1;
    for (const wv of waves) m += wv.a * Math.sin(2 * Math.PI * ((wv.fx * x) / w + (wv.fy * y) / h) + wv.phase);
    for (const v of voids) {
      const t = Math.min(1, torus(x, y, v.x, v.y) / v.rad);
      m *= 0.15 + 0.85 * smooth(t);
    }
    let lift = 1;
    for (const c of clusters) {
      const t = Math.min(1, torus(x, y, c.x, c.y) / c.rad);
      lift = Math.max(lift, 1 + (boost - 1) * (1 - smooth(t)));
    }
    return Math.min(1.25 * boost, Math.max(0, m * lift));
  };
}

// Galaxy and star instances for one layer, in layer pixel space.
// `density` below 1 thins galaxies unevenly through densityMap (stars are unaffected).
// `mapSeed` is shared by all layers so sparse pockets line up through depth.
function populate(seed: number, w: number, h: number, kind: "far" | "mid" | "near", density = 1, mapSeed = seed): Instance[] {
  const r = rng(seed);
  const unit = Math.min(w, h) / 900;
  const area = (w * h) / (1440 * 900);
  const out: Instance[] = [];
  const spec = {
    far: { galaxies: 260, stars: 380, gMin: 3, gMax: 16, bright: [0.25, 0.6], spikes: 0 },
    mid: { galaxies: 70, stars: 70, gMin: 10, gMax: 46, bright: [0.45, 0.9], spikes: 4 },
    near: { galaxies: 12, stars: 18, gMin: 30, gMax: 90, bright: [0.6, 1.0], spikes: 7 },
  }[kind];
  // Low densities get clusters that reach about 1/2 density.
  const map = density < 1 ? densityMap(mapSeed, w, h, Math.max(1, 0.5 / density)) : null;
  const gCount = Math.round(spec.galaxies * area);
  for (let i = 0; i < gCount; i++) {
    const roll = r();
    const type = roll < 0.42 ? 0 : roll < 0.7 ? 1 : roll < 0.88 ? 2 : 3;
    const size = (spec.gMin + Math.pow(r(), 2.2) * (spec.gMax - spec.gMin)) * unit;
    const ratio = type === 2 ? 0.12 + r() * 0.12 : type === 1 ? 0.55 + r() * 0.4 : 0.35 + r() * 0.65;
    const x = r() * w;
    const y = r() * h;
    const g: Instance = [x, y, size, ratio, r() * Math.PI, type, r(), spec.bright[0] + r() * (spec.bright[1] - spec.bright[0]), r()];
    if (map && r() > density * map(x, y)) continue;
    out.push(g);
  }
  const sCount = Math.round(spec.stars * area);
  for (let i = 0; i < sCount; i++) {
    const spiked = i < spec.spikes;
    const size = (spiked ? 26 + r() * 30 : 2.5 + r() * 5) * unit;
    out.push([r() * w, r() * h, size, 1, 0, 4, r(), spiked ? 0.9 + r() * 0.4 : 0.35 + r() * 0.5, r()]);
  }
  return out;
}

// Compiling is split in two: startProgram() queues the work, checkProgram() reads the result.
// Reading any status makes the browser wait for the driver, so with KHR_parallel_shader_compile
// the live field polls for completion first and the page stays responsive meanwhile.
function startProgram(gl: WebGL2RenderingContext, vs: string, fs: string) {
  const prog = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    gl.attachShader(prog, sh);
  }
  gl.linkProgram(prog);
  return prog;
}

function checkProgram(gl: WebGL2RenderingContext, prog: WebGLProgram) {
  if (gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  const logs = gl.getAttachedShaders(prog)?.map((sh) => gl.getShaderInfoLog(sh)).join(" ");
  throw new Error(gl.getProgramInfoLog(prog) || logs || "shader");
}

class Field {
  private gl: WebGL2RenderingContext;
  private quadProg: WebGLProgram;
  private compProg: WebGLProgram;
  // Created in setup(), once the programs have compiled.
  private quadVao!: WebGLVertexArrayObject;
  private compVao!: WebGLVertexArrayObject;
  private instBuf!: WebGLBuffer;
  private layers: { tex: WebGLTexture; fbo: WebGLFramebuffer }[] = [];
  private u: Record<string, WebGLUniformLocation | null> = {};
  private w = 0;
  private h = 0;
  private margin = 0;
  private scale = 1;

  constructor(
    private canvas: HTMLCanvasElement,
    private seed: number,
    // Only still exports read pixels back (toDataURL); the live canvas doesn't keep its buffer.
    preserve = false,
  ) {
    const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, premultipliedAlpha: false, preserveDrawingBuffer: preserve });
    if (!gl) throw new Error("webgl2");
    this.gl = gl;
    this.quadProg = startProgram(gl, QUAD_VS, QUAD_FS);
    this.compProg = startProgram(gl, COMP_VS, COMP_FS);
  }

  /** Resolves once both programs have compiled, without blocking the page while they do. */
  async ready() {
    const gl = this.gl;
    const ext = gl.getExtension("KHR_parallel_shader_compile");
    if (ext) {
      const done = (prog: WebGLProgram) => gl.getProgramParameter(prog, ext.COMPLETION_STATUS_KHR) as boolean;
      while (!done(this.quadProg) || !done(this.compProg)) await new Promise((r) => window.setTimeout(r, 16));
    }
    this.setup();
  }

  private isSetUp = false;

  /** Checks the programs and creates the buffers and vertex arrays that drawing needs. */
  private setup() {
    if (this.isSetUp) return;
    this.isSetUp = true;
    const gl = this.gl;
    checkProgram(gl, this.quadProg);
    checkProgram(gl, this.compProg);
    for (const name of ["uL0", "uL1", "uL2", "uRes", "uLayer", "uMargin", "uPar", "uLens", "uThetaE", "uTime", "uTile"]) {
      this.u[name] = gl.getUniformLocation(this.compProg, name);
    }
    const corners = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);
    const cornerBuf = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, cornerBuf);
    gl.bufferData(gl.ARRAY_BUFFER, corners, gl.STATIC_DRAW);

    this.instBuf = gl.createBuffer()!;
    this.quadVao = gl.createVertexArray()!;
    gl.bindVertexArray(this.quadVao);
    const loc = (n: string) => gl.getAttribLocation(this.quadProg, n);
    gl.bindBuffer(gl.ARRAY_BUFFER, cornerBuf);
    gl.enableVertexAttribArray(loc("aCorner"));
    gl.vertexAttribPointer(loc("aCorner"), 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.instBuf);
    const bytes = STRIDE * 4;
    for (const [name, size, offset] of [["aA", 4, 0], ["aB", 4, 16], ["aSeed", 1, 32]] as const) {
      gl.enableVertexAttribArray(loc(name));
      gl.vertexAttribPointer(loc(name), size, gl.FLOAT, false, bytes, offset);
      gl.vertexAttribDivisor(loc(name), 1);
    }

    this.compVao = gl.createVertexArray()!;
    gl.bindVertexArray(this.compVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, cornerBuf);
    const cl = gl.getAttribLocation(this.compProg, "aCorner");
    gl.enableVertexAttribArray(cl);
    gl.vertexAttribPointer(cl, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);
  }

  /** Resize the canvas and redraw the three galaxy layers. `extra` adds instances to the mid layer. */
  private tile = false;

  build(cssW: number, cssH: number, scale: number, extra: Instance[] = [], extraFar: Instance[] = [], tile = false, density = 1) {
    const steps = this.buildSteps(cssW, cssH, scale, extra, extraFar, tile, density);
    while (!steps.next().done) {
      // run every step now
    }
  }

  /** The same work as build(), yielding after each layer so a caller can spread it over several tasks. */
  *buildSteps(cssW: number, cssH: number, scale: number, extra: Instance[] = [], extraFar: Instance[] = [], tile = false, density = 1) {
    this.setup();
    this.tile = tile;
    const gl = this.gl;
    this.scale = Math.min(window.devicePixelRatio || 1, DPR_CAP) * scale;
    this.w = Math.max(1, Math.round(cssW * this.scale));
    this.h = Math.max(1, Math.round(cssH * this.scale));
    this.margin = tile ? 0 : Math.round(48 * this.scale);
    this.canvas.width = this.w;
    this.canvas.height = this.h;
    const lw = this.w + this.margin * 2;
    const lh = this.h + this.margin * 2;

    for (const l of this.layers) {
      gl.deleteTexture(l.tex);
      gl.deleteFramebuffer(l.fbo);
    }
    this.layers = [];
    const kinds = ["far", "mid", "near"] as const;
    for (const [i, kind] of kinds.entries()) {
      // State is re-set per layer: a caller may run other GL work between steps.
      gl.useProgram(this.quadProg);
      gl.uniform2f(gl.getUniformLocation(this.quadProg, "uRes"), lw, lh);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);
      const tex = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, lw, lh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const fbo = gl.createFramebuffer()!;
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      gl.viewport(0, 0, lw, lh);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      let inst = populate(this.seed * 7 + i * 101, lw, lh, kind, density, this.seed * 13 + 5);
      const toLayer = (list: Instance[]) =>
        list.map((e) => [e[0] * this.scale + this.margin, e[1] * this.scale + this.margin, e[2] * this.scale, ...e.slice(3)] as Instance);
      if (kind === "mid" && extra.length) inst = inst.concat(toLayer(extra));
      if (kind === "far" && extraFar.length) inst = inst.concat(toLayer(extraFar));
      // Seamless tile: copy anything that crosses an edge to the opposite side.
      if (tile) {
        const wrapped: Instance[] = [];
        for (const it of inst) {
          const r = it[2];
          for (const dx of [-lw, 0, lw]) {
            for (const dy of [-lh, 0, lh]) {
              if (!dx && !dy) continue;
              const x = it[0] + dx;
              const y = it[1] + dy;
              if (x > -r && x < lw + r && y > -r && y < lh + r) wrapped.push([x, y, ...it.slice(2)] as Instance);
            }
          }
        }
        inst = inst.concat(wrapped);
      }
      const data = new Float32Array(inst.flat());
      gl.bindVertexArray(this.quadVao);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.instBuf);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, inst.length);
      this.layers.push({ tex, fbo });
      gl.disable(gl.BLEND);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      yield;
    }
  }

  /** True when WebGL is drawn on the CPU (no graphics hardware): the live field would be too slow there. */
  isSoftware() {
    const gl = this.gl;
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer);
  }

  /** One composite frame. Positions are in CSS px; converted here. */
  draw(t: number, parX: number, parY: number, lensX: number, lensY: number, thetaE: number) {
    const gl = this.gl;
    gl.viewport(0, 0, this.w, this.h);
    gl.useProgram(this.compProg);
    gl.bindVertexArray(this.compVao);
    this.layers.forEach((l, i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, l.tex);
      gl.uniform1i(this.u[`uL${i}`], i);
    });
    const s = this.scale;
    gl.uniform2f(this.u.uRes, this.w, this.h);
    gl.uniform2f(this.u.uLayer, this.w + this.margin * 2, this.h + this.margin * 2);
    gl.uniform1f(this.u.uMargin, this.margin);
    gl.uniform2f(this.u.uPar, parX * s, parY * s);
    gl.uniform2f(this.u.uLens, lensX * s, lensY * s);
    gl.uniform1f(this.u.uThetaE, thetaE * s);
    gl.uniform1f(this.u.uTime, t);
    gl.uniform1f(this.u.uTile, this.tile ? 1 : 0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
}

// A closed, slow lens path through free space: the largest ellipse whose every
// sample stays out of the avoid-rects (inflated by the lens radius). Falls back to
// the freest single point when nothing fits.
function planLensPath(w: number, h: number, avoid: Rect[], pad: number, seed: number): { x: number; y: number }[] {
  const r = rng(seed);
  const blocked = (x: number, y: number) =>
    x < pad || y < pad || x > w - pad || y > h - pad || avoid.some((a) => x > a.x - pad && x < a.x + a.w + pad && y > a.y - pad && y < a.y + a.h + pad);
  const ellipse = (cx: number, cy: number, rx: number, ry: number, phase: number, n = 240) =>
    Array.from({ length: n }, (_, i) => {
      const t = (i / n) * Math.PI * 2 + phase;
      return { x: cx + Math.cos(t) * rx, y: cy + Math.sin(t) * ry };
    });
  let best: { x: number; y: number }[] = [];
  let bestArea = 0;
  for (let gx = 1; gx < 24; gx++) {
    for (let gy = 1; gy < 16; gy++) {
      const cx = (gx / 24) * w;
      const cy = (gy / 16) * h;
      if (blocked(cx, cy)) continue;
      for (const k of [0.32, 0.24, 0.17, 0.11, 0.06]) {
        const rx = w * k;
        const ry = h * k * (0.6 + r() * 0.5);
        if (rx * ry <= bestArea) break;
        const loop = ellipse(cx, cy, rx, ry, r() * Math.PI * 2, 96);
        if (loop.every((p) => !blocked(p.x, p.y))) {
          best = ellipse(cx, cy, rx, ry, 0);
          bestArea = rx * ry;
          break;
        }
      }
    }
  }
  if (best.length) return best;
  for (let gx = 1; gx < 24; gx++) for (let gy = 1; gy < 16; gy++) if (!blocked((gx / 24) * w, (gy / 16) * h)) return [{ x: (gx / 24) * w, y: (gy / 16) * h }];
  return [];
}

// Galaxy forms a project mark can ask for (data-galaxy): shader type, axis ratio, size and brightness.
const GALAXY_FORMS: Record<string, { type: number; ratio: [number, number]; size: number; bright: number }> = {
  spiral: { type: 0, ratio: [0.55, 0.85], size: 0.95, bright: 1.7 },
  "edge-on": { type: 2, ratio: [0.14, 0.2], size: 0.95, bright: 1.7 },
  "face-on": { type: 0, ratio: [0.88, 0.98], size: 0.9, bright: 2.1 },
  elliptical: { type: 1, ratio: [0.62, 0.78], size: 1.6, bright: 3.2 },
};

// The page hides the still while the live field is expected (SurveyField.astro); this shows it again.
const showStill = () => document.documentElement.classList.remove("field-pending");

// Hands control back to the browser between pieces of start-up work.
const yieldToMain = () => new Promise<void>((resolve) => window.setTimeout(resolve, 0));

async function mount(root: HTMLElement) {
  const canvas = root.querySelector<HTMLCanvasElement>("canvas.field-canvas");
  if (!canvas) return;
  const host = root.closest<HTMLElement>("[data-field-host]") ?? root;
  const seed = Number(root.dataset.seed ?? 1975);

  let field: Field;
  try {
    field = new Field(canvas, seed);
  } catch {
    showStill();
    return; // no WebGL2: the still image stays
  }
  if (field.isSoftware()) {
    showStill();
    return; // no graphics hardware: the still image stays
  }
  try {
    await field.ready();
  } catch {
    showStill();
    return; // shaders failed: the still image stays
  }
  await yieldToMain();

  let scaleIdx = 0;
  let path: { x: number; y: number }[] = [];
  let pathLength = 0;
  let thetaE = 0;
  let running = false;
  let visible = true;
  // Stopped on purpose: `off` (reduced motion switched on, or the GL context was lost) hides the
  // canvas for good; `stalled` (too slow even at the lowest scale) keeps a static frame on screen.
  // Neither restarts when the tab becomes visible again.
  let off = false;
  let stalled = false;
  let builtW = 0;
  let builtH = 0;
  let lensX = -1e4;
  let lensY = -1e4;
  let raf = 0;
  let last = 0;
  let t = 0;
  let along = 0;
  const par = { x: 0, y: 0 };
  let target = { x: 0, y: 0 };
  const intervals: number[] = [];
  // Inspectable from the console (window.__surveyField); no DOM writes per frame.
  const debug: { lens?: object } = {};
  (window as unknown as { __surveyField: typeof debug }).__surveyField = debug;

  // Measures the page and returns the arguments for a field build.
  const prepare = () => {
    const box = root.getBoundingClientRect();
    const extra: Instance[] = [];
    host.querySelectorAll<HTMLElement>("[data-source]").forEach((el, i) => {
      // The mark box itself is never transformed (the reticle inside it scales on entrance and hover).
      const m = el.getBoundingClientRect();
      const form = GALAXY_FORMS[el.dataset.galaxy ?? ""] ?? GALAXY_FORMS.spiral;
      const r = rng(seed + i * 13);
      const ratio = form.ratio[0] + r() * (form.ratio[1] - form.ratio[0]);
      extra.push([m.left - box.left + m.width / 2, m.top - box.top + m.height / 2, m.width * form.size, ratio, r() * Math.PI, form.type, 0.5 + r() * 0.4, form.bright, r()]);
    });
    thetaE = Math.min(box.width, box.height) * 0.085;
    // The header sits over the top of the field (taller when text is enlarged; Base.astro measures it).
    const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 84;
    const avoid: Rect[] = [{ x: 0, y: 0, w: box.width, h: headerH }];
    host.querySelectorAll<HTMLElement>("[data-lens-avoid], [data-source]").forEach((el) => {
      const a = el.getBoundingClientRect();
      avoid.push({ x: a.left - box.left, y: a.top - box.top, w: a.width, h: a.height });
    });
    path = planLensPath(box.width, box.height, avoid, thetaE * 1.15, seed);
    pathLength = path.reduce((sum, p, i) => sum + Math.hypot(p.x - path[(i + 1) % path.length].x, p.y - path[(i + 1) % path.length].y), 0);
    // Lensing only shows when something bright sits behind the mass, so a few
    // background galaxies are placed near the lens path. As the lens passes they
    // stretch into arcs and, when aligned, an Einstein ring.
    const behind: Instance[] = [];
    const rb = rng(seed + 991);
    for (let i = 0; i < 6 && path.length > 1; i++) {
      const p = path[Math.floor(((i + rb()) / 6) * path.length) % path.length];
      const off = thetaE * (0.15 + rb() * 0.5);
      const ang = rb() * Math.PI * 2;
      behind.push([p.x + Math.cos(ang) * off, p.y + Math.sin(ang) * off, thetaE * (0.35 + rb() * 0.3), 0.5 + rb() * 0.4, rb() * Math.PI, rb() < 0.6 ? 0 : 3, rb(), 1.1 + rb() * 0.5, rb()]);
    }
    builtW = Math.round(box.width);
    builtH = Math.round(box.height);
    return [box.width, box.height, SCALES[scaleIdx], extra, behind] as const;
  };
  const drawNow = () => field.draw(t, par.x, par.y, lensX, lensY, path.length ? thetaE : 0);
  const layout = () => {
    if (off) return;
    field.build(...prepare());
    host.classList.add("field-live");
    // Resizing clears the canvas; when the loop isn't running, put a frame back right away.
    if (!running || !visible) drawNow();
  };
  // First build: one layer per task, so the page stays responsive while the field starts.
  const layoutStaged = async () => {
    const steps = field.buildSteps(...prepare());
    while (!steps.next().done) await yieldToMain();
    host.classList.add("field-live");
  };

  const frame = (now: number) => {
    raf = 0;
    if (!running || !visible) return;
    const dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
    if (last) intervals.push(now - last);
    last = now;
    t += dt;
    // Parallax: critically damped follow of the pointer, plus a slow autonomous drift.
    const k = 1 - Math.exp(-dt * 2.6);
    par.x += (target.x + Math.sin(t * 0.07) * 6 - par.x) * k;
    par.y += (target.y + Math.cos(t * 0.05) * 4 - par.y) * k;
    // The lens drifts around its loop at roughly 16 CSS px per second.
    let lx = -1e4;
    let ly = -1e4;
    if (path.length) {
      const step = Math.max(1, pathLength / path.length);
      along = (along + dt * 16) % (path.length * step);
      const idx = along / step;
      const a = path[Math.floor(idx) % path.length];
      const b = path[(Math.floor(idx) + 1) % path.length];
      const f = idx - Math.floor(idx);
      lx = a.x + (b.x - a.x) * f;
      ly = a.y + (b.y - a.y) * f;
    }
    lensX = lx;
    lensY = ly;
    drawNow();
    debug.lens = { x: Math.round(lx), y: Math.round(ly), thetaE: Math.round(thetaE), points: path.length, scale: SCALES[scaleIdx] };

    // Step resolution down when frames run long; stop animating at the floor. A steady ~33 ms
    // rhythm is a 30 fps cap (iOS Low Power Mode, battery savers), not slowness, so it doesn't count.
    if (intervals.length >= 90) {
      const avg = intervals.reduce((s, v) => s + v, 0) / intervals.length;
      const sd = Math.sqrt(intervals.reduce((s, v) => s + (v - avg) ** 2, 0) / intervals.length);
      intervals.length = 0;
      const capped30 = Math.abs(avg - 1000 / 30) < 3.5 && sd < 4;
      if (avg > SLOW_FRAME_MS && !capped30) {
        if (scaleIdx < SCALES.length - 1) {
          scaleIdx++;
          layout();
        } else {
          stalled = true;
          running = false;
          return;
        }
      }
    }
    raf = requestAnimationFrame(frame);
  };

  const start = () => {
    if (running || off || stalled) return;
    running = true;
    last = 0;
    if (!raf) raf = requestAnimationFrame(frame);
  };
  const stop = () => {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  };

  await layoutStaged();
  lensX = path[0]?.x ?? -1e4;
  lensY = path[0]?.y ?? -1e4;
  drawNow();
  canvas.classList.add("is-ready");
  start();

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && running) {
      last = 0;
      if (!raf) raf = requestAnimationFrame(frame);
    }
  }).observe(root);

  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));

  // Rebuild only when the size really changed (the observer also fires once when it starts).
  let resizeTimer = 0;
  new ResizeObserver(([entry]) => {
    const { width, height } = entry.contentRect;
    if (Math.round(width) === builtW && Math.round(height) === builtH) return;
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(layout, 150);
  }).observe(root);

  // Mobile browsers can drop the GL context (GPU reset, memory pressure): fall back to the still.
  const turnOff = () => {
    off = true;
    stop();
    showStill();
    canvas.classList.remove("is-ready");
    host.classList.remove("field-live");
  };
  canvas.addEventListener("webglcontextlost", turnOff);

  host.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse") return;
      const box = root.getBoundingClientRect();
      target = { x: ((e.clientX - box.left) / box.width - 0.5) * 22, y: ((e.clientY - box.top) / box.height - 0.5) * 14 };
    },
    { passive: true },
  );
  host.addEventListener("pointerleave", () => (target = { x: 0, y: 0 }));

  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", (e) => {
    if (e.matches) turnOff();
  });
}

function allowed() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  if (nav.connection?.saveData) return false;
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory < 4) return false;
  return true;
}

/**
 * Renders a still frame (no lens, no project galaxies) and returns it as a PNG data URL.
 * With `tile`, the frame wraps seamlessly so it can repeat as a background.
 * Used by scripts/render-field.mjs.
 */
function renderStill(width: number, height: number, seed = 1975, tile = false, density = 1) {
  const canvas = document.createElement("canvas");
  const field = new Field(canvas, seed, true);
  const dpr = window.devicePixelRatio || 1;
  field.build(width / Math.min(dpr, DPR_CAP), height / Math.min(dpr, DPR_CAP), 1, [], [], tile, density);
  field.draw(0, 0, 0, -1e4, -1e4, 0);
  return canvas.toDataURL("image/png");
}

export function mountSurveyFields() {
  (window as unknown as { __fieldStill: typeof renderStill }).__fieldStill = renderStill;
  if (!allowed()) {
    showStill();
    return;
  }
  const go = () => document.querySelectorAll<HTMLElement>("[data-survey-field][data-live]").forEach((el) => void mount(el));
  const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
  const schedule = () => (idle ? idle(go, { timeout: 1500 }) : window.setTimeout(go, 200));
  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, { once: true });
}
