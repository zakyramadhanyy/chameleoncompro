import logo from './logo.json';
import { CAM_Z, FS, VS } from './shaders';

/*
 * Hero: 3D Chameleon logo.
 * The logo's four ribbons (crest, body, tail, eye) are rasterised from their outlines, turned into
 * signed distance fields, then ray-marched in WebGL2 as inflated, glossy shapes.
 */
interface LogoData { w: number; h: number; parts: number[][][]; atlas: string; tile: number[] }
interface Sdf { W: number; H: number; res: number; shape: Float32Array; parts: Float32Array }
export interface Hero3D { start(delay?: number): void; dispose(): void }

const data = logo as LogoData;

export function createHero3D(host: HTMLElement): Hero3D {
  const canvas = document.createElement('canvas');
  canvas.className = 'hero3d';
  canvas.dataset.cursor = '';
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', 'Chameleon logo in 3D. Drag to spin it.');
  host.appendChild(canvas);

  const BB = [32.9, 18.4, 135.2, 122.5];                  // mark bounds in source px
  const CX = (BB[0] + BB[2]) / 2, CY = (BB[1] + BB[3]) / 2;
  const K = 2 / (BB[3] - BB[1]);                          // object units per source px (mark height = 2)
  const HALF_W = (BB[2] - BB[0]) / 2 * K;
  const PAD = 8, DOM = [BB[0] - PAD, BB[1] - PAD, BB[2] + PAD, BB[3] + PAD];
  const TAN = Math.tan(15 * Math.PI / 180), TAU = Math.PI * 2, Z_MAX = 0.19;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const img = new Image();
  const listeners = new AbortController(), { signal } = listeners;
  let gl!: WebGL2RenderingContext, U: Record<string, WebGLUniformLocation | null> = {}, sdf!: Sdf;
  let ready = false, wanted = false, disposed = false, raf: number | null = null;

  // Outline -> canvas path as a closed uniform cubic B-spline (curvature-continuous, so reflections stay smooth)
  function tracePath(ctx: CanvasRenderingContext2D, polys: number[][]) {
    ctx.beginPath();
    polys.forEach(p => {
      const n = p.length / 2, P = (i: number) => { const j = (i + n) % n * 2; return [p[j], p[j + 1]]; };
      for (let i = 0; i < n; i++) {
        const [x0, y0] = P(i - 1), [x1, y1] = P(i), [x2, y2] = P(i + 1), [x3, y3] = P((i + 2) % n);
        if (i === 0) ctx.moveTo((x0 + 4 * x1 + x2) / 6, (y0 + 4 * y1 + y2) / 6);
        ctx.bezierCurveTo((2 * x1 + x2) / 3, (2 * y1 + y2) / 3, (x1 + 2 * x2) / 3, (y1 + 2 * y2) / 3,
                          (x1 + 4 * x2 + x3) / 6, (y1 + 4 * y2 + y3) / 6);
      }
      ctx.closePath();
    });
  }

  // Felzenszwalb & Huttenlocher squared Euclidean distance transform
  const INF = 1e20;
  function edt(g: Float64Array, w: number, h: number, f: Float64Array, v: Uint16Array, z: Float64Array) {
    for (let x = 0; x < w; x++) edt1d(g, x, w, h, f, v, z);
    for (let y = 0; y < h; y++) edt1d(g, y * w, 1, w, f, v, z);
  }
  function edt1d(g: Float64Array, off: number, stride: number, n: number, f: Float64Array, v: Uint16Array, z: Float64Array) {
    v[0] = 0; z[0] = -INF; z[1] = INF; f[0] = g[off];
    for (let q = 1, k = 0, s = 0; q < n; q++) {
      f[q] = g[off + q * stride];
      const q2 = q * q;
      do { const r = v[k]; s = (f[q] - f[r] + q2 - r * r) / (q - r) / 2; } while (s <= z[k] && --k > -1);
      k++; v[k] = q; z[k] = s; z[k + 1] = INF;
    }
    for (let q = 0, k = 0; q < n; q++) {
      while (z[k + 1] < q) k++;
      const r = v[k], d = q - r;
      g[off + q * stride] = f[r] + d * d;
    }
  }
  // Distance fields (object units, negative inside):
  //   shape: R = whole silhouette, G = distance to the nearest *other* ribbon (drives the seams)
  //   parts: one field per ribbon, used to pick colours
  const yieldTask = () => new Promise(r => setTimeout(r, 0));
  async function buildSdf(res: number): Promise<Sdf> {
    const W = Math.ceil((DOM[2] - DOM[0]) * res), H = Math.ceil((DOM[3] - DOM[1]) * res), N = W * H;
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const ctx = cv.getContext('2d', { willReadFrequently: true })!;
    const outer = new Float64Array(N), inner = new Float64Array(N);
    const len = Math.max(W, H), f = new Float64Array(len), v = new Uint16Array(len), z = new Float64Array(len + 1);
    const field = (draw: () => void) => {
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
      ctx.setTransform(res, 0, 0, res, -DOM[0] * res, -DOM[1] * res);
      ctx.fillStyle = ctx.strokeStyle = '#fff'; draw();
      const px = ctx.getImageData(0, 0, W, H).data, d = new Float32Array(N);
      for (let i = 0; i < N; i++) {
        const a = px[i * 4 + 3] / 255;
        if (a >= 1) { outer[i] = 0; inner[i] = INF; }
        else if (a <= 0) { outer[i] = INF; inner[i] = 0; }
        else { const e = 0.5 - a; outer[i] = e > 0 ? e * e : 0; inner[i] = e < 0 ? e * e : 0; }
      }
      edt(outer, W, H, f, v, z); edt(inner, W, H, f, v, z);
      for (let i = 0; i < N; i++) d[i] = (Math.sqrt(outer[i]) - Math.sqrt(inner[i])) * K / res;
      return d;
    };
    const parts = new Float32Array(N * 4);
    for (let c = 0; c < data.parts.length; c++) {          // one field per task keeps the page responsive
      const d = field(() => { tracePath(ctx, data.parts[c]); ctx.fill('evenodd'); });
      for (let i = 0; i < N; i++) parts[i * 4 + c] = d[i];
      await yieldTask();
    }
    // the silhouette is drawn with a thin stroke so hairline gaps between ribbons close, then offset back
    const CLOSE = 0.8;
    const sil = field(() => data.parts.forEach(polys => {
      tracePath(ctx, polys); ctx.fill('evenodd'); ctx.lineWidth = CLOSE; ctx.lineJoin = 'round'; ctx.stroke();
    }));
    await yieldTask();
    const shape = new Float32Array(N * 2);
    for (let i = 0; i < N; i++) {
      const p = i * 4, a = parts[p], b = parts[p + 1], c = parts[p + 2], d = parts[p + 3];
      const lo1 = Math.min(a, b), hi1 = Math.max(a, b), lo2 = Math.min(c, d), hi2 = Math.max(c, d);
      shape[i * 2] = sil[i] + CLOSE / 2 * K;
      shape[i * 2 + 1] = Math.min(Math.max(lo1, lo2), Math.min(hi1, hi2));   // second smallest
    }
    boxBlur(shape, W, H, 2, Math.round(res / 2), 3);
    return { W, H, res, shape, parts };
  }
  // three box passes ~ gaussian (sigma ~3.5 texels): irons rasterisation ripples out of the shape field
  function boxBlur(a: Float32Array, w: number, h: number, ch: number, r: number, passes: number) {
    const tmp = new Float32Array(a.length), norm = 1 / (2 * r + 1);
    const run = (src: Float32Array, dst: Float32Array, len: number, count: number, stride: number, lineStride: number) => {
      for (let l = 0; l < count; l++) for (let c = 0; c < ch; c++) {
        const base = l * lineStride + c;
        let acc = 0;
        for (let i = -r; i <= r; i++) acc += src[base + Math.min(len - 1, Math.max(0, i)) * stride];
        for (let i = 0; i < len; i++) {
          dst[base + i * stride] = acc * norm;
          acc += src[base + Math.min(len - 1, i + r + 1) * stride] - src[base + Math.max(0, i - r) * stride];
        }
      }
    };
    for (let p = 0; p < passes; p++) { run(a, tmp, w, h, ch, w * ch); run(tmp, a, h, w, w * ch, ch); }
  }

  // Flat logo for browsers without WebGL2
  function fallback2D() {
    const s = 4, c = document.createElement('canvas'), ctx = c.getContext('2d')!, [tw, th] = data.tile;
    c.width = (BB[2] - BB[0] + 4) * s; c.height = (BB[3] - BB[1] + 4) * s;
    data.parts.forEach((polys, i) => {
      ctx.save(); ctx.setTransform(s, 0, 0, s, -(BB[0] - 2) * s, -(BB[1] - 2) * s);
      tracePath(ctx, polys); ctx.clip('evenodd');
      ctx.drawImage(img, (i % 2) * tw, (i >> 1) * th, tw, th, 0, 0, data.w, data.h);
      ctx.restore();
    });
    const wrap = document.createElement('div');
    wrap.className = 'hero-fallback'; wrap.setAttribute('role', 'img'); wrap.setAttribute('aria-label', 'Chameleon logo');
    wrap.appendChild(c); canvas.style.display = 'none'; host.appendChild(wrap);
  }

  function compile(type: number, src: string) {
    const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader error');
    return s;
  }
  function initGL() {
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VS));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) ?? 'link error');
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const texture = (unit: number, upload: () => void) => {
      gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); upload();
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    };
    // full float where it can be filtered (smoother normals); half float otherwise
    const f32 = !!gl.getExtension('OES_texture_float_linear');
    texture(0, () => gl.texImage2D(gl.TEXTURE_2D, 0, f32 ? gl.RG32F : gl.RG16F, sdf.W, sdf.H, 0, gl.RG, gl.FLOAT, sdf.shape));
    texture(1, () => gl.texImage2D(gl.TEXTURE_2D, 0, f32 ? gl.RGBA32F : gl.RGBA16F, sdf.W, sdf.H, 0, gl.RGBA, gl.FLOAT, sdf.parts));
    texture(2, () => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img));
    ['uShape', 'uParts', 'uAtlas', 'uRes', 'uRot', 'uPos', 'uScale', 'uTime', 'uInflate', 'uHue', 'uTan', 'uEps',
     'uSdfMap', 'uTileMap', 'uBoxMin', 'uBoxMax'].forEach(n => U[n] = gl.getUniformLocation(prog, n));
    gl.uniform1i(U.uShape, 0); gl.uniform1i(U.uParts, 1); gl.uniform1i(U.uAtlas, 2);
    const sx = sdf.W / sdf.res, sy = sdf.H / sdf.res;
    gl.uniform4f(U.uSdfMap, 1 / (K * sx), -1 / (K * sy), (CX - DOM[0]) / sx, (CY - DOM[1]) / sy);
    gl.uniform4f(U.uTileMap, 1 / (K * data.w), -1 / (K * data.h), CX / data.w, CY / data.h);
    gl.uniform3f(U.uBoxMin, -HALF_W - 0.02, -1.02, -Z_MAX);
    gl.uniform3f(U.uBoxMax, HALF_W + 0.02, 1.02, Z_MAX);
    gl.uniform1f(U.uTan, TAN); gl.uniform1f(U.uEps, K / sdf.res);
  }

  // R = Ry * Rx * Rz, column-major
  function rotation(ax: number, ay: number, az: number) {
    const cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay), cz = Math.cos(az), sz = Math.sin(az);
    return new Float32Array([
      cy * cz + sy * sx * sz, cx * sz, -sy * cz + cy * sx * sz,
      -cy * sz + sy * sx * cz, cx * cz, sy * sz + cy * sx * cz,
      sy * cx, -sx, cy * cx]);
  }

  let dpr = Math.min(devicePixelRatio || 1, 1.5), fit = 0.7;
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    const W = Math.round(w * dpr), H = Math.round(h * dpr);
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    gl.viewport(0, 0, W, H);
    const hh = TAN * CAM_Z, hw = hh * w / h;
    fit = Math.min(hh * 0.64, hw * 0.8 / HALF_W);
  }

  // Motion state: idle sway, pointer tilt, drag-to-spin with inertia, colour shift while hovered
  let last = 0, shownAt = 0, frames = 0, acc = 0, spin = 0, spinV = 0, hue = 0, hover = false, drag = false, lastX = 0;
  const ptr = { x: 0, y: 0 }, tgt = { x: 0, y: 0 };
  const easeOutCubic = (k: number) => 1 - Math.pow(1 - k, 3);
  const easeOutBack = (k: number) => 1 + 2.7 * Math.pow(k - 1, 3) + 1.7 * Math.pow(k - 1, 2);
  addEventListener('pointermove', e => { tgt.x = e.clientX / innerWidth - 0.5; tgt.y = e.clientY / innerHeight - 0.5; }, { signal });
  canvas.addEventListener('pointerenter', () => hover = true);
  canvas.addEventListener('pointerleave', () => hover = false);
  canvas.addEventListener('pointerdown', e => { drag = true; lastX = e.clientX; spinV = 0; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => { if (!drag) return; spinV = (e.clientX - lastX) * 0.01; spin += spinV; lastX = e.clientX; });
  canvas.addEventListener('pointerup', () => drag = false);
  canvas.addEventListener('pointercancel', () => drag = false);

  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000)); last = now;
    const time = reduce ? 0 : now / 1000;
    const k = reduce ? 1 : Math.min(1, Math.max(0, now - shownAt) / 1700);
    ptr.x += (tgt.x - ptr.x) * Math.min(1, dt * 3); ptr.y += (tgt.y - ptr.y) * Math.min(1, dt * 3);
    if (!drag) {
      spin += spinV; spinV *= Math.pow(0.05, dt);
      if (Math.abs(spinV) < 0.003) spin += (Math.round(spin / TAU) * TAU - spin) * Math.min(1, dt * 2.5);
    }
    if (hover || drag) hue += dt * 0.5;
    else hue += (Math.round(hue / TAU) * TAU - hue) * Math.min(1, dt * 1.6);
    const ay = Math.sin(time * 0.45) * 0.28 + ptr.x * 0.55 + spin - (1 - easeOutCubic(k)) * 1.6;
    const ax = Math.sin(time * 0.33) * 0.08 + ptr.y * 0.35;
    gl.uniformMatrix3fv(U.uRot, false, rotation(ax, ay, Math.sin(time * 0.27) * 0.05));
    gl.uniform3f(U.uPos, 0, Math.sin(time * 0.8) * 0.05, 0);
    gl.uniform1f(U.uScale, fit * (0.82 + 0.18 * easeOutCubic(k)));
    gl.uniform1f(U.uInflate, 0.25 + 0.75 * easeOutBack(k));
    gl.uniform1f(U.uHue, hue); gl.uniform1f(U.uTime, time);
    gl.uniform2f(U.uRes, canvas.width, canvas.height);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    // adaptive resolution: lower the pixel ratio when frames run long
    acc += dt;
    if (++frames === 40) { if (acc / frames > 0.024 && dpr > 0.75) { dpr -= 0.25; resize(); } frames = 0; acc = 0; }
  }
  let introDelay = 0;
  function loop() {
    if (raf || !ready || !wanted) return;
    resize(); last = performance.now(); shownAt = last + introDelay;
    raf = requestAnimationFrame(frame);
  }
  function halt() { if (raf) cancelAnimationFrame(raf); raf = null; }

  async function boot() {
    try {
      const ctx = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance' });
      if (!ctx) throw new Error('WebGL2 unavailable');
      gl = ctx;
      sdf = await buildSdf(innerWidth < 900 ? 4 : 6);
      if (disposed) return;
      initGL();
      ready = true; canvas.classList.add('ready'); loop();
    } catch (e) { if (disposed) return; console.warn('[hero3d]', e); fallback2D(); }
  }
  canvas.addEventListener('webglcontextlost', e => { if (!disposed) e.preventDefault(); ready = false; halt(); });
  canvas.addEventListener('webglcontextrestored', () => { try { initGL(); ready = true; loop(); } catch (e) { fallback2D(); } });
  addEventListener('resize', () => { if (ready && raf) resize(); }, { signal });
  img.src = data.atlas;
  img.decode().then(() => setTimeout(() => { if (!disposed) boot(); }, 30), () => {});

  return {
    start(delay = 0) { wanted = true; introDelay = delay; loop(); },
    dispose() {
      disposed = true; wanted = false; ready = false; halt(); listeners.abort();
      gl?.getExtension('WEBGL_lose_context')?.loseContext();
      host.replaceChildren();
    },
  };
}
