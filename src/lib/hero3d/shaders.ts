export const CAM_Z = 6;

export const VS = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

export const FS = `#version 300 es
precision highp float;
out vec4 outColor;
uniform sampler2D uShape, uParts, uAtlas;
uniform vec2 uRes;
uniform mat3 uRot;
uniform vec3 uPos, uBoxMin, uBoxMax;
uniform vec4 uSdfMap, uTileMap;
uniform float uScale, uTime, uInflate, uHue, uTan, uEps;

const float RAD = 0.30, THK = 0.15;               // edge rounding radius, half thickness
const float SEAM_D = 0.04, SEAM_W = 0.05;         // groove where two ribbons meet
const float LIP = 0.7;                            // Lipschitz correction for the seams
const float CAM_Z = ${CAM_Z.toFixed(1)};

// cubic B-spline filtering from 4 bilinear taps: smooth normals without texel facets
vec4 cubic(float v) {
  vec4 n = vec4(1.0, 2.0, 3.0, 4.0) - v, s = n * n * n;
  float x = s.x, y = s.y - 4.0 * s.x, z = s.z - 4.0 * s.y + 6.0 * s.x;
  return vec4(x, y, z, 6.0 - x - y - z) / 6.0;
}
vec4 bicubic(sampler2D tex, vec2 uv) {
  vec2 size = vec2(textureSize(tex, 0)), st = uv * size - 0.5, f = fract(st);
  st -= f;
  vec4 xc = cubic(f.x), yc = cubic(f.y);
  vec4 c = st.xxyy + vec2(-0.5, 1.5).xyxy;
  vec4 s = vec4(xc.xz + xc.yw, yc.xz + yc.yw);
  vec4 o = (c + vec4(xc.yw, yc.yw) / s) / size.xxyy;
  float sx = s.x / (s.x + s.y), sy = s.z / (s.z + s.w);
  return mix(mix(texture(tex, o.yw), texture(tex, o.xw), sx), mix(texture(tex, o.yz), texture(tex, o.xz), sx), sy);
}

// inflated extrusion of a 2D distance d with an elliptical edge profile
float ribbon(float d, float z, float r, float h) {
  float s = r / h;
  float e = (length(vec2(max(r + d, 0.0), z * s)) - r) / max(s, 1.0);
  return max(e, max(d, z - h));
}
float shape(vec2 f, float z) {
  float seam = SEAM_D * uInflate * exp(-f.y * f.y / (SEAM_W * SEAM_W));
  return ribbon(f.x, abs(z) + seam, RAD, THK * uInflate) * LIP;
}
vec2 sdfUv(vec2 p) { return p * uSdfMap.xy + uSdfMap.zw; }
float map(vec3 p) { return shape(texture(uShape, sdfUv(p.xy)).xy, p.z); }
float mapSmooth(vec3 p) { return shape(bicubic(uShape, sdfUv(p.xy)).xy, p.z); }

vec3 calcNormal(vec3 p) {
  vec2 k = vec2(1.0, -1.0);
  return normalize(k.xyy * mapSmooth(p + k.xyy * uEps) + k.yyx * mapSmooth(p + k.yyx * uEps) +
                   k.yxy * mapSmooth(p + k.yxy * uEps) + k.xxx * mapSmooth(p + k.xxx * uEps));
}
float calcAO(vec3 p, vec3 n) {
  float o = 0.0, w = 1.0;
  for (int i = 1; i <= 4; i++) { float h = 0.03 * float(i); o += (h - map(p + n * h)) * w; w *= 0.7; }
  return clamp(1.0 - 1.6 * o, 0.0, 1.0);
}
vec3 tile(int i, vec2 p) {
  vec2 t = clamp(p * uTileMap.xy + uTileMap.zw, vec2(0.003), vec2(0.997));
  return texture(uAtlas, (vec2(float(i % 2), float(i / 2)) + t) * 0.5).rgb;
}
// colour of the nearest ribbon, sampled from just inside its own outline (never from the atlas padding)
const float INSET = 0.012;
vec3 ribbonColour(int i, vec2 p, float d, vec2 g) { return tile(i, p - normalize(g + 1e-6) * max(d + INSET, 0.0)); }
vec3 albedo(vec2 p) {
  vec4 d = texture(uParts, sdfUv(p));
  vec2 e = vec2(uEps * 2.0, 0.0);
  vec4 gx = texture(uParts, sdfUv(p + e.xy)) - texture(uParts, sdfUv(p - e.xy));
  vec4 gy = texture(uParts, sdfUv(p + e.yx)) - texture(uParts, sdfUv(p - e.yx));
  float m = min(min(d.x, d.y), min(d.z, d.w));
  vec4 w = exp(-max(d - m, 0.0) / 0.008);
  vec3 c = ribbonColour(0, p, d.x, vec2(gx.x, gy.x)) * w.x + ribbonColour(1, p, d.y, vec2(gx.y, gy.y)) * w.y +
           ribbonColour(2, p, d.z, vec2(gx.z, gy.z)) * w.z + ribbonColour(3, p, d.w, vec2(gx.w, gy.w)) * w.w;
  return c / (w.x + w.y + w.z + w.w);
}
vec3 hueShift(vec3 c, float a) {
  const mat3 toYIQ = mat3(0.299, 0.596, 0.211, 0.587, -0.274, -0.523, 0.114, -0.322, 0.312);
  const mat3 toRGB = mat3(1.0, 1.0, 1.0, 0.956, -0.272, -1.106, 0.621, -0.647, 1.703);
  vec3 q = toYIQ * c;
  float h = atan(q.z, q.y) + a, ch = length(q.yz);
  return toRGB * vec3(q.x, ch * cos(h), ch * sin(h));
}
// studio environment: overhead softbox, key strip, cyan rim, magenta bounce
vec3 env(vec3 r) {
  vec3 c = mix(vec3(0.01, 0.008, 0.02), vec3(0.035, 0.03, 0.06), smoothstep(-0.8, 0.8, r.y));
  c += vec3(2.8) * smoothstep(0.52, 0.86, r.y) * smoothstep(0.8, 0.4, abs(r.x));
  c += vec3(1.9, 1.82, 1.75) * smoothstep(0.2, 0.0, abs(r.x + 0.6)) * smoothstep(-0.35, 0.15, r.y) * smoothstep(0.8, 0.4, r.y);
  c += vec3(0.25, 0.75, 1.0) * smoothstep(0.24, 0.0, abs(r.x - 0.8)) * smoothstep(-0.6, 0.1, r.y);
  c += vec3(0.6, 0.12, 0.42) * smoothstep(-0.3, -0.9, r.y);
  return c;
}
vec3 softClip(vec3 x) { return mix(x, 1.0 - 0.2 * exp(-(x - 0.8) / 0.2), step(0.8, x)); }

void main() {
  vec2 ndc = (gl_FragCoord.xy * 2.0 - uRes) / uRes.y;
  vec3 rdW = normalize(vec3(ndc * uTan, -1.0));
  mat3 rt = transpose(uRot);
  vec3 ro = rt * (vec3(0.0, 0.0, CAM_Z) - uPos) / uScale;
  vec3 rd = rt * rdW;
  vec3 inv = 1.0 / mix(rd, vec3(1e-6), step(abs(rd), vec3(1e-6)));
  vec3 t0 = (uBoxMin - ro) * inv, t1 = (uBoxMax - ro) * inv;
  vec3 a = min(t0, t1), b = max(t0, t1);
  float tn = max(max(a.x, a.y), a.z), tf = min(min(b.x, b.y), b.z);
  if (tf <= max(tn, 0.0)) { outColor = vec4(0.0); return; }

  float pix = 2.0 * uTan / uRes.y;
  float t = max(tn, 0.0), hit = -1.0, best = 1e9, bestT = t;
  for (int i = 0; i < 200; i++) {
    float d = map(ro + rd * t), c = t * pix;
    if (d < c * 0.06) { hit = t; break; }
    if (d / c < best) { best = d / c; bestT = t; }
    t += d * 0.9;
    if (t > tf) break;
  }
  float alpha = 1.0;
  if (hit < 0.0) {                       // near miss: cone coverage gives an anti-aliased silhouette
    alpha = clamp((1.0 - best / 0.35) / 0.83, 0.0, 1.0);
    if (alpha <= 0.001) { outColor = vec4(0.0); return; }
    hit = bestT;
  } else {
    for (int j = 0; j < 4; j++) hit += map(ro + rd * hit);   // settle onto the surface before shading
  }
  vec3 p = ro + rd * hit, n = calcNormal(p);
  vec3 N = normalize(uRot * n), V = -rdW, Rf = reflect(rdW, N);
  float ndv = clamp(dot(N, V), 0.0, 1.0), ao = calcAO(p, n);

  vec3 base = albedo(p.xy);
  if (abs(uHue) > 0.001) base = clamp(hueShift(base, uHue), 0.0, 1.0);
  base = pow(base, vec3(2.2));

  vec3 L1 = normalize(vec3(-0.5, 0.7, 0.6)), L2 = normalize(vec3(0.75, -0.15, 0.5));
  float w1 = dot(N, L1) * 0.5 + 0.5;
  vec3 col = base * (0.22 + 0.9 * w1 * w1 + 0.2 * max(dot(N, L2), 0.0)) * mix(0.55, 1.0, ao);
  col += base * pow(1.0 - ndv, 3.0) * 0.35;                                // rim glow in its own colour
  float F = 0.04 + 0.96 * pow(1.0 - ndv, 5.0);
  col += env(Rf) * mix(0.06, 0.9, F) * ao;                                 // clear-coat reflections
  col += vec3(1.4) * pow(max(dot(N, normalize(L1 + V)), 0.0), 260.0) * ao; // tight highlight
  vec3 film = 0.5 + 0.5 * cos(6.2832 * (vec3(0.0, 0.33, 0.67) + ndv * 1.3 + uTime * 0.02));
  col += film * F * 0.25;                                                   // iridescent sheen
  col = pow(softClip(col), vec3(1.0 / 2.2));
  outColor = vec4(col * alpha, alpha);
}`;
