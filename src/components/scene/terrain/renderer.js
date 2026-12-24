import { SURFACE_VERT, surfaceFrag } from "./shaders";

const nextFrame = () => new Promise((done) => requestAnimationFrame(done));

/** Starts compiling without waiting; browsers do the work on another thread. */
function start(gl, vert, frag) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vert],
    [gl.FRAGMENT_SHADER, frag],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  return program;
}

/** Waits for a program without blocking the page. Null if it failed. */
async function finish(gl, program) {
  const parallel = gl.getExtension("KHR_parallel_shader_compile");
  while (parallel && !gl.isContextLost() && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
    await nextFrame();
  }
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    if (import.meta.env.DEV) {
      gl.getAttachedShaders(program)?.forEach((s) => console.error(gl.getShaderInfoLog(s)));
    }
    return null;
  }
  const u = {};
  const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < count; i++) {
    const { name } = gl.getActiveUniform(program, i);
    u[name] = gl.getUniformLocation(program, name);
  }
  return { program, u };
}

/**
 * Draws the terrain on a canvas. Resolves to null when WebGL2 or the shaders
 * aren't available. `settings` is read on every draw, so the development page
 * can change it live; only `octaves` is fixed when the shaders are built.
 */
export async function createTerrain(canvas, settings) {
  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "low-power",
  });
  if (!gl) return null;

  const surface = await finish(gl, start(gl, SURFACE_VERT, surfaceFrag(settings.octaves)));
  if (!surface) return null;

  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);

  let size = [1, 1];
  let ratio = 1;

  const field = ({ u }, time, pointer) => {
    const s = settings;
    gl.uniform2fv(u.size, size);
    gl.uniform1f(u.ratio, ratio);
    gl.uniform1f(u.time, time);
    gl.uniform1ui(u.seed, s.seed);
    for (const key of ["scale", "lacunarity", "persistence", "amplitude", "ridge", "warp"]) gl.uniform1f(u[key], s[key]);
    gl.uniform3f(u.pointer, pointer.x, pointer.y, pointer.strength * s.pointer);
  };

  return {
    resize(width, height, nextRatio) {
      size = [width, height];
      ratio = nextRatio;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
    },

    /** @param {number} seconds elapsed @param {{x,y,strength}} pointer in field units */
    draw(seconds, pointer) {
      if (gl.isContextLost()) return;
      const s = settings;
      const time = seconds * s.speed;
      // The light swings a few degrees either way over about four minutes.
      const angle = (s.lightAngle * Math.PI) / 180 + 0.14 * Math.sin(time * 0.026);
      const length = Math.hypot(1, s.lightHeight);
      // Small screens get fewer layers, so the ground between them survives.
      const span = Math.sqrt(size[0] * size[1]);
      const density = Math.min(Math.max((span / 1140) ** 0.55, 0.68), 1.3);

      gl.useProgram(surface.program);
      field(surface, time, pointer);
      const { u } = surface;
      gl.uniform1f(u.contours, s.contours * density);
      for (const key of ["edgeWidth", "edgeDepth", "edgeLight", "shadow", "exposure", "curve", "curveSoftness", "grain", "paper"]) gl.uniform1f(u[key], s[key]);
      gl.uniform3f(u.light, Math.cos(angle) / length, Math.sin(angle) / length, s.lightHeight / length);
      gl.uniform1f(u.relief, s.relief);
      gl.uniform1f(u.haze, s.haze);
      gl.uniform1f(u.hazeTime, time * s.hazeSpeed);
      gl.uniform1ui(u.frame, Math.floor(seconds * 24) % 4096); // film runs at 24fps
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },

    dispose() {
      gl.deleteVertexArray(vao);
      gl.deleteProgram(surface.program);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}

/** Where a point in the hero (CSS px from its top left) lies on the terrain. */
export function toField(x, y, width, height) {
  const unit = Math.sqrt(width * height);
  return { x: (x - width * 0.62) / unit, y: (height - y - height * 0.6) / unit };
}
