/**
 * Hero "data field": a dot matrix drawn by one fragment shader on a
 * fullscreen triangle with raw WebGL2 (no three.js). It acts as a lens under
 * the cursor: nearby dots spread, grow and brighten, and a few tint to the accent.
 * It renders only while something changes, so an idle field costs nothing.
 */

const VERT = /* glsl */ `#version 300 es
const vec2 P[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() { gl_Position = vec4(P[gl_VertexID], 0.0, 1.0); }`;

const FRAG = /* glsl */ `#version 300 es
precision highp float;
uniform vec2 u_res;       // device px
uniform float u_dpr;
uniform vec2 u_mouse;     // css px, top-left origin
uniform float u_strength; // 0..1
uniform float u_spacing;  // css px
uniform vec3 u_fg;
uniform vec3 u_accent;
uniform float u_base;      // idle dot alpha, per theme
out vec4 outColor;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

void main() {
  vec2 frag = vec2(gl_FragCoord.x, u_res.y - gl_FragCoord.y) / u_dpr;
  vec2 d = frag - u_mouse;
  float dist = length(d);
  float f = u_strength * smoothstep(280.0, 0.0, dist);
  // Inverse warp: sample closer to the cursor, so dots appear pushed outward.
  vec2 p = frag - d * f * 0.32;
  vec2 cell = floor(p / u_spacing);
  vec2 local = p - (cell + 0.5) * u_spacing;
  float h = hash(cell);
  float r = 0.95 + f * 1.9;
  float dotMask = 1.0 - smoothstep(r - 0.55, r + 0.55, length(local));
  float alpha = (u_base + f * 0.42) * dotMask;
  float tint = f * f * step(0.9, h);
  vec3 col = mix(u_fg, u_accent, tint);
  outColor = vec4(col * alpha, alpha);
}`;

type Options = { spacing?: number; onReady?: () => void };

function parseColor(value: string): [number, number, number] {
  const hex = value.trim().replace("#", "");
  if (hex.length !== 6) return [0.93, 0.93, 0.93];
  return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as [number, number, number];
}

function compile(gl: WebGL2RenderingContext, type: number, src: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.warn(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function createField(
  canvas: HTMLCanvasElement,
  host: HTMLElement,
  { spacing = 24, onReady }: Options = {},
): (() => void) | null {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "low-power",
  });
  if (!gl) return null;

  const vs = compile(gl, gl.VERTEX_SHADER, VERT);
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
  const program = gl.createProgram();
  if (!vs || !fs || !program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);

  const u = {
    res: gl.getUniformLocation(program, "u_res"),
    dpr: gl.getUniformLocation(program, "u_dpr"),
    mouse: gl.getUniformLocation(program, "u_mouse"),
    strength: gl.getUniformLocation(program, "u_strength"),
    spacing: gl.getUniformLocation(program, "u_spacing"),
    fg: gl.getUniformLocation(program, "u_fg"),
    accent: gl.getUniformLocation(program, "u_accent"),
    base: gl.getUniformLocation(program, "u_base"),
  };

  let dpr = 1;
  const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
  const strength = { v: 0, t: 0 };
  const client = { x: -9999, y: -9999 };
  let frame = 0;
  let last = 0;
  let ready = false;

  const readColors = () => {
    const styles = getComputedStyle(document.documentElement);
    gl.uniform3fv(u.fg, parseColor(styles.getPropertyValue("--fg")));
    gl.uniform3fv(u.accent, parseColor(styles.getPropertyValue("--accent")));
    gl.uniform1f(u.base, parseFloat(styles.getPropertyValue("--field-alpha")) || 0.14);
  };

  const draw = () => {
    gl.uniform2f(u.res, canvas.width, canvas.height);
    gl.uniform1f(u.dpr, dpr);
    gl.uniform2f(u.mouse, mouse.x, mouse.y);
    gl.uniform1f(u.strength, strength.v);
    gl.uniform1f(u.spacing, spacing);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!ready) {
      ready = true;
      onReady?.();
    }
  };

  const tick = (now: number) => {
    const dt = last ? Math.min(now - last, 64) : 16.7;
    last = now;
    const km = 1 - Math.pow(1 - 0.16, dt / 16.7);
    const ks = 1 - Math.pow(1 - 0.07, dt / 16.7);
    if (mouse.x < -9000) {
      mouse.x = mouse.tx;
      mouse.y = mouse.ty;
    }
    mouse.x += (mouse.tx - mouse.x) * km;
    mouse.y += (mouse.ty - mouse.y) * km;
    strength.v += (strength.t - strength.v) * ks;
    draw();
    const settled =
      Math.abs(mouse.tx - mouse.x) < 0.1 &&
      Math.abs(mouse.ty - mouse.y) < 0.1 &&
      Math.abs(strength.t - strength.v) < 0.002;
    if (settled) {
      strength.v = strength.t;
      frame = 0;
      last = 0;
      draw();
      return;
    }
    frame = requestAnimationFrame(tick);
  };

  const request = () => {
    if (!frame) frame = requestAnimationFrame(tick);
  };

  const updateTarget = () => {
    const rect = host.getBoundingClientRect();
    const inside =
      client.x >= rect.left &&
      client.x <= rect.right &&
      client.y >= rect.top &&
      client.y <= rect.bottom;
    mouse.tx = client.x - rect.left;
    mouse.ty = client.y - rect.top;
    strength.t = inside ? 1 : 0;
    request();
  };

  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    client.x = event.clientX;
    client.y = event.clientY;
    updateTarget();
  };
  const onLeave = () => {
    strength.t = 0;
    request();
  };
  const onScroll = () => {
    if (client.x > -9000) updateTarget();
  };

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    draw();
  };

  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  const mo = new MutationObserver(() => {
    readColors();
    draw();
  });
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);

  readColors();
  resize();

  return () => {
    cancelAnimationFrame(frame);
    ro.disconnect();
    mo.disconnect();
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("scroll", onScroll);
    document.documentElement.removeEventListener("pointerleave", onLeave);
    gl.deleteProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    gl.deleteVertexArray(vao);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };
}
