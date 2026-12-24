/**
 * GLSL for the hero terrain. Every noise lookup returns its value together
 * with its exact slope, so contour width, and lighting both come
 * from one evaluation of the same elevation field.
 */

/** The elevation field. */
const FIELD = `
uniform vec2 size;        // hero size, CSS px
uniform float time;       // seconds, already scaled by the speed setting
uniform uint seed;
uniform float scale, lacunarity, persistence, amplitude, ridge, warp;
uniform vec3 pointer;     // xy: position in field units, z: strength

float unit() { return sqrt(size.x * size.y); }

// CSS px (origin bottom left) to field units. The origin sits up and right of
// centre, so the same formation leads the composition at every screen shape.
vec2 toField(vec2 px) { return (px - size * vec2(0.62, 0.6)) / unit(); }

// A pseudo-random slope for each lattice point (PCG integer hash).
vec2 gradient(ivec2 cell, uint salt) {
  uvec3 v = uvec3(uvec2(cell), seed * 131u + salt) * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z; v.y += v.z * v.x;
  return vec2(v.xy) * (2.0 / 4294967295.0) - 1.0;
}

// Gradient noise. x: value, yz: its derivative. Turning every gradient by the
// same small angle makes the field evolve in place instead of sliding past.
vec3 noise(vec2 p, uint salt, float turn) {
  vec2 cell = floor(p), f = p - cell;
  ivec2 i = ivec2(cell);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  vec2 du = 30.0 * f * f * (f * (f - 2.0) + 1.0);
  float c = cos(turn), s = sin(turn);
  mat2 r = mat2(c, s, -s, c);
  vec2 ga = r * gradient(i, salt), gb = r * gradient(i + ivec2(1, 0), salt);
  vec2 gc = r * gradient(i + ivec2(0, 1), salt), gd = r * gradient(i + ivec2(1, 1), salt);
  float a = dot(ga, f), b = dot(gb, f - vec2(1, 0));
  float g = dot(gc, f - vec2(0, 1)), d = dot(gd, f - vec2(1, 1));
  float k = a - b - g + d;
  return vec3(a + u.x * (b - a) + u.y * (g - a) + u.x * u.y * k,
              ga + u.x * (gb - ga) + u.y * (gc - ga) + u.x * u.y * (ga - gb - gc + gd)
                 + du * (u.yx * k + vec2(b, g) - a));
}

// The land shifts back and forth around its composed shape and never leaves it.
// Each field has its own rate (radians per second), so the motion doesn't repeat.
float sway(float rate) { return 0.34 * sin(time * rate); }

// The quiet corner behind the name: 0 in the open, 1 at the lower left.
// Returns value and derivative in field units.
vec3 quiet(vec2 p) {
  vec2 r = vec2(0.42, 0.3) * size / unit();
  vec2 d = (p - toField(vec2(0.1, 0.12) * size)) / r;
  float v = exp(-dot(d, d));
  return vec3(v, -2.0 * v * d / r);
}

// Elevation, roughly 0..1, and its slope per field unit.
vec3 elevation(vec2 p) {
  // Domain warp: bend the coordinates with two broad, slowly turning fields.
  vec2 q = p * scale;
  vec3 wx = noise(q * 0.6 + 3.1, 11u, sway(0.027));
  vec3 wy = noise(q * 0.6 + 8.7, 12u, sway(-0.021));
  vec3 vx = noise(q * 1.5 + 1.7, 13u, sway(-0.034));
  vec3 vy = noise(q * 1.5 + 5.3, 14u, sway(0.031));
  vec2 at = q + warp * (vec2(wx.x, wy.x) * 1.7 + vec2(vx.x, vy.x) * 0.3);
  mat2 bend = mat2(1.0) // columns: d(at)/dq.x, d(at)/dq.y
    + warp * (mat2(wx.y, wy.y, wx.z, wy.z) * 1.7 * 0.6 + mat2(vx.y, vy.y, vx.z, vy.z) * 0.3 * 1.5);

  // Fractional Brownian motion, each octave turned to hide the lattice and
  // folded into ridges by the ridge setting.
  float h = 0.0, a = 1.0, total = 0.0;
  vec2 g = vec2(0);
  mat2 m = mat2(1.0);
  mat2 step_ = lacunarity * mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < OCTAVES; i++) {
    vec3 n = noise(m * at + float(i) * 7.3, 20u + uint(i), sway(0.019 + 0.007 * float(i))) * 1.7;
    float r = sqrt(n.x * n.x + 0.09); // a rounded |n|: crests, not creases
    vec3 fold = vec3(0.62 - 1.75 * r, -1.75 * n.x / r * n.yz);
    n = mix(n, fold, ridge * (i == 0 ? 0.55 : 1.0));
    h += a * n.x;
    g += a * (n.yz * m);
    total += a;
    a *= persistence;
    m = step_ * m;
  }
  g = (g / total) * bend * scale;
  h = h / total;

  // Wide, flat valleys and steeper heights.
  float t = clamp(0.5 + 0.62 * h, 0.0, 1.2);
  float shaped = t * t * (1.35 - 0.35 * t);
  g *= 0.62 * (2.7 * t - 1.05 * t * t);

  // Lower the land toward the name, and let the pointer press on it slightly.
  vec3 k = quiet(p);
  float keep = 1.0 - 0.62 * k.x;
  g = g * keep - shaped * 0.62 * k.yz;
  h = shaped * keep;
  vec2 d = (p - pointer.xy) / 0.13;
  float push = pointer.z * 0.035 * exp(-dot(d, d));
  return amplitude * vec3(h + push, g - 2.0 * push * d / 0.13);
}
`;

export const SURFACE_VERT = `#version 300 es
void main() { // one oversized triangle covers the canvas
  gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4.0 - 1.0, 0, 1);
}`;

export const surfaceFrag = (octaves) => `#version 300 es
#define OCTAVES ${octaves}
precision highp float;
precision highp int;
${FIELD}
uniform float ratio;      // canvas px per CSS px
uniform float contours, edgeWidth, edgeDepth, edgeLight, shadow;
uniform vec3 light;
uniform float relief, haze, hazeTime;
uniform float exposure, curve, curveSoftness, grain, paper;
uniform uint frame;
out vec4 color;

// How much light reaches a point: 1 inside the lit field, 0 in the black. The
// light falls in a tall oval hung from the top of the hero, so its edge sweeps
// from the upper right down to the lower left. The edge is crisper at the right,
// looser at the bottom, and breathes very slightly.
float lit(vec2 px) {
  vec2 uv = px / size;
  float tall = smoothstep(1.1, 0.7, size.x / size.y); // rounder on phones, so it still sweeps
  vec2 d = (uv - vec2(0.3, 1.02)) / mix(vec2(0.6, 0.94), vec2(0.76, 0.74), tall);
  float angle = atan(d.y, d.x);
  float edge = length(d)
    + 0.035 * sin(angle * 2.0 + time * 0.05)
    + 0.05 * noise(uv * 1.7 + 4.0, 80u, sway(0.03) * 2.0).x;
  float loose = curveSoftness * mix(0.17, 0.36, smoothstep(0.1, 1.3, -angle));
  float k = 1.0 - smoothstep(1.0 - loose, 1.0 + loose * 0.55, edge);
  float low = smoothstep(0.02, 0.34, uv.y); // all dark before the hero ends
  return mix(1.0, k * k * (1.6 - 0.6 * k), curve) * low;
}

// Film grain: a new pattern every frame, softened over neighbouring pixels.
float film() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  uint salt = 200u + frame;
  return gradient(at, salt).x * 0.6
       + (gradient(at + ivec2(1, 0), salt).x + gradient(at + ivec2(0, 1), salt).x) * 0.35
       + gradient(at + ivec2(1, 1), salt).x * 0.2;
}

void main() {
  vec2 px = gl_FragCoord.xy / ratio;
  vec2 p = toField(px);
  vec3 e = elevation(p);
  float h = e.x / max(amplitude, 0.01);
  vec2 slope = e.yz;
  float open = 1.0 - quiet(p).x;

  // Haze: its own broad noise, drifting on its own clock.
  vec2 hp = p * 1.25 + vec2(0.014, -0.006) * hazeTime;
  float cloud = noise(hp + 40.0, 60u, hazeTime * 0.03).x
              + 0.5 * noise(hp * 2.1 - vec2(0.009, 0.013) * hazeTime, 61u, hazeTime * -0.04).x;
  float mist = haze * smoothstep(-0.18, 0.42, cloud) * open;

  // The land is cut into layers at even steps of elevation. Dividing a distance
  // in elevation by the slope gives it in pixels, so every edge has the same
  // width on gentle and steep ground and is never jagged.
  float level = h * contours;
  float perPx = max(length(slope) / max(amplitude, 0.01) * contours / unit(), 1e-5);
  float above = fract(level) / perPx;         // px up from the edge below
  float below = (1.0 - fract(level)) / perPx; // px down from the edge above
  float near = min(above, below);
  float cut = smoothstep(0.001, 0.005, perPx)          // level ground has no edge
            * (1.0 - 0.8 * smoothstep(0.1, 0.24, perPx)) // crowded edges soften
            * (1.0 - 0.8 * mist) * mix(0.3, 1.0, open);

  // Each edge is a rounded lip in the surface, not a drawn line: it tilts the
  // surface normal downhill, and the light does the rest.
  float soft = edgeWidth + 0.35 / ratio;
  float lip = exp(-near * near / (soft * soft)) * cut;
  vec2 downhill = -slope / max(length(slope), 1e-4);

  vec2 tooth = noise(px / 2.1 + 9.0, 41u, 0.0).yz * 0.035;
  vec3 normal = normalize(vec3(-slope * relief + downhill * lip * edgeDepth - tooth, 1.0));
  float diffuse = max(dot(normal, light), 0.0) / light.z; // 1 on level ground

  // Material: valley floor to graphite, lit from one side.
  float rise = smoothstep(0.08, 0.72, h);
  float tone = mix(0.098, 0.192, rise) * clamp(diffuse, 0.4, 2.6);

  // The layer above shades the one below it, most deeply right at its foot.
  float foot = exp(-below / (9.0 + 0.012 * unit())) * smoothstep(0.0, 1.6, below) * smoothstep(0.0, 1.6, above);
  tone *= 1.0 - shadow * foot * cut;

  // Worn graphite: edges polish slightly brighter, even turned from the light.
  tone += lip * edgeLight * mix(1.0, 0.08, paper) * mix(0.3, 1.0, rise) * mix(0.35, 1.0, smoothstep(0.3, 1.8, diffuse));

  tone = mix(tone, 0.27, mist * 0.36);
  tone *= mix(0.66, 1.0, open);

  // The black curve. It is part of the light, so the layers sink into it.
  // What it sinks into is the page's own background, so the two never meet.
  const float FLOOR = 11.0 / 255.0;  // --bg, dark theme
  const float PAPER = 236.0 / 255.0; // --bg, light theme
  float k = lit(px);
  tone = mix(FLOOR + tone * exposure * k, mix(PAPER, min(0.7 + tone * 0.95, 0.985), k), paper);

  // Grain belongs to the light as well: strongest in the lit graphite, nearly
  // gone in the black. Because it is alive, nothing sits still over moving land.
  float amount = grain * mix(0.014 + 0.14 * tone, 0.02, paper) * min(0.85 + 0.25 * ratio, 1.4);
  tone += film() * amount;
  color = vec4(vec3(tone), 1);
}`;
