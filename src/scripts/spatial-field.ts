/**
 * Abysse WebGL 2 en arrière-plan total (« dans l'eau »).
 * - Caustiques animées en GLSL (interférences de surface réfractées).
 * - Rayons de lumière fins plongeant depuis la surface.
 * - Gradient abyssal évoluant avec la profondeur de défilement et le monde actif.
 * - Lampe douce qui suit le pointeur.
 * Sans WebGL 2 accéléré, le canevas garde son fond CSS (worlds.css) ;
 * image figée sous prefers-reduced-motion.
 */

const VS = `#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

const FS = `#version 300 es
precision highp float;
in vec2 v_uv;
uniform float u_time;
uniform float u_scroll;
uniform float u_surge;
uniform vec2 u_res;
uniform vec2 u_pointer;
uniform vec3 u_tint;
out vec4 o;

// Caustiques sous-marines rapides par interférence multi-ondes
float caustic(vec2 p, float t) {
  vec2 i = p;
  float c = 0.0;
  float inten = 0.055;
  for (int n = 0; n < 4; n++) {
    float ft = t * (1.0 - (3.2 / float(n + 1)));
    i = p + vec2(
      cos(ft - i.x) + sin(ft + i.y),
      sin(ft - i.y) + cos(ft + i.x)
    );
    c += 1.0 / length(vec2(
      p.x / (sin(i.x + ft) / inten),
      p.y / (cos(i.y + ft) / inten)
    ));
  }
  c /= 4.0;
  c = 1.18 - pow(c, 1.35);
  return clamp(pow(abs(c), 7.5), 0.0, 1.0);
}

// Rayons volumétriques depuis la surface de l'eau
float godRay(vec2 uv, float t, vec2 ptr) {
  vec2 src = vec2(0.5 + ptr.x * 0.12, 1.25);
  vec2 dir = uv - src;
  float ang = atan(dir.y, dir.x);
  float r1 = sin(ang * 14.0 + t * 0.45) * 0.5 + 0.5;
  float r2 = sin(ang * 23.0 - t * 0.32 + 1.4) * 0.5 + 0.5;
  float beam = pow(r1 * r2, 1.6);
  float vertical = smoothstep(0.05, 1.0, uv.y);
  return beam * vertical;
}

void main() {
  vec2 uv = v_uv;
  float aspect = u_res.x / max(1.0, u_res.y);
  vec2 p = vec2(uv.x * aspect, uv.y);

  // Déplacement continu en profondeur avec le scroll
  float depthShift = u_scroll * 0.35;
  float t = u_time * 0.5;

  // 1. Abysse obsidienne : presque noir, une seule lueur venue de la surface
  vec3 deepCol    = vec3(0.006, 0.010, 0.020);
  vec3 midCol     = mix(vec3(0.010, 0.030, 0.070), u_tint * 0.10, 0.5);
  vec3 surfaceCol = mix(vec3(0.020, 0.075, 0.170), u_tint * 0.22, 0.5);

  float depthFactor = clamp(uv.y - depthShift * 0.25, 0.0, 1.0);
  vec3 water = mix(deepCol, midCol, smoothstep(0.15, 0.7, depthFactor));
  water = mix(water, surfaceCol, smoothstep(0.7, 1.05, depthFactor));

  // 2. Faisceaux fins qui plongent depuis la surface
  float rays = godRay(uv, t, u_pointer);
  water += u_tint * rays * (0.07 + u_surge * 0.08);

  // 3. Caustiques : filets de lumière nets, surtout près de la surface
  vec2 cUv = p * 2.4 + vec2(u_pointer.x * 0.15, -depthShift * 1.4);
  float c1 = caustic(cUv, t * 0.6);
  float c2 = caustic(cUv * 1.4 + vec2(3.1, 1.7), -t * 0.45);
  float caustics = (c1 * 0.6 + c2 * 0.4) * smoothstep(0.25, 1.0, uv.y);
  water += mix(vec3(0.35, 0.62, 1.0), u_tint, 0.4) * caustics * (0.16 + u_surge * 0.12);

  // 4. Lampe qui suit le pointeur : on éclaire l'endroit que l'on regarde
  vec2 lamp = vec2((u_pointer.x * 0.5 + 0.5) * aspect, 0.5 - u_pointer.y * 0.5);
  water += u_tint * exp(-3.2 * length(p - lamp)) * 0.06;

  // Vignette : bords sombres, lecture du contenu préservée
  float vig = smoothstep(1.2, 0.25, length(uv - vec2(0.5, 0.55)));
  water *= mix(0.55, 1.0, vig);

  o = vec4(water, 1.0);
}`;

interface Rgb {
  r: number;
  g: number;
  b: number;
}

const DEFAULT_TINT: Rgb = { r: 0.22, g: 0.56, b: 0.98 };

const WORLD_TINTS: Record<string, Rgb> = {
  command: { r: 0.22, g: 0.56, b: 0.98 },
  architecture: { r: 0.18, g: 0.48, b: 0.96 },
  'key-studio': { r: 0.42, g: 0.72, b: 1.0 },
  workbench: { r: 0.30, g: 0.58, b: 0.92 },
  vault: { r: 0.12, g: 0.34, b: 0.86 },
  'ai-lab': { r: 0.14, g: 0.78, b: 0.74 },
  advisory: { r: 0.32, g: 0.68, b: 0.98 },
  editorial: { r: 0.24, g: 0.54, b: 0.96 },
};

function compileShader(gl: WebGL2RenderingContext, type: number, src: string): WebGLShader {
  const sh = gl.createShader(type);
  if (!sh) throw new Error('shader');
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(sh) ?? 'compile');
  }
  return sh;
}

export function initSpatialField(): void {
  const canvas = document.querySelector<HTMLCanvasElement>('[data-spatial-field]');
  if (!canvas) return;

  // Pas de rendu logiciel (SwiftShader, llvmpipe) : un shader plein écran à
  // chaque image saturerait le processeur (machines virtuelles, bureau à
  // distance, Chrome sans GPU des tests). Le fond CSS du canevas prend le relais.
  const gl = canvas.getContext('webgl2', {
    alpha: false,
    antialias: false,
    powerPreference: 'low-power',
    failIfMajorPerformanceCaveat: true,
  });
  if (!gl) return;

  let prog: WebGLProgram;
  try {
    const vs = compileShader(gl, gl.VERTEX_SHADER, VS);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FS);
    const p = gl.createProgram();
    if (!p) return;
    gl.attachShader(p, vs);
    gl.attachShader(p, fs);
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return;
    prog = p;
  } catch {
    return;
  }

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

  const aPos = gl.getAttribLocation(prog, 'a_pos');
  const uTime = gl.getUniformLocation(prog, 'u_time');
  const uScroll = gl.getUniformLocation(prog, 'u_scroll');
  const uSurge = gl.getUniformLocation(prog, 'u_surge');
  const uRes = gl.getUniformLocation(prog, 'u_res');
  const uPointer = gl.getUniformLocation(prog, 'u_pointer');
  const uTint = gl.getUniformLocation(prog, 'u_tint');

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0;
  let height = 0;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  let pointerX = 0;
  let pointerY = 0;
  let targetX = 0;
  let targetY = 0;
  window.addEventListener(
    'pointermove',
    (e) => {
      targetX = (e.clientX / Math.max(1, width) - 0.5) * 2;
      targetY = (e.clientY / Math.max(1, height) - 0.5) * 2;
    },
    { passive: true },
  );

  const initialKey = document.body.dataset.activeWorld ?? document.body.dataset.world ?? 'command';
  const initT = WORLD_TINTS[initialKey] ?? DEFAULT_TINT;
  const activeTint: Rgb = { r: initT.r, g: initT.g, b: initT.b };
  let lastWorld = initialKey;
  let surge = 0;
  let smoothScroll = 0;
  let time = 0;
  let rafId = 0;
  let running = true;

  const draw = () => {
    const worldKey = document.body.dataset.activeWorld ?? document.body.dataset.world ?? 'command';
    if (worldKey !== lastWorld) {
      lastWorld = worldKey;
      surge = 1;
    }
    const targetTint = WORLD_TINTS[worldKey] ?? DEFAULT_TINT;
    activeTint.r += (targetTint.r - activeTint.r) * 0.04;
    activeTint.g += (targetTint.g - activeTint.g) * 0.04;
    activeTint.b += (targetTint.b - activeTint.b) * 0.04;

    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const scrollNorm = window.scrollY / maxScroll;
    smoothScroll += (scrollNorm - smoothScroll) * 0.08;
    pointerX += (targetX - pointerX) * 0.05;
    pointerY += (targetY - pointerY) * 0.05;
    surge *= 0.94;
    time += 0.016;

    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    gl.uniform1f(uTime, time);
    gl.uniform1f(uScroll, smoothScroll);
    gl.uniform1f(uSurge, surge);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform2f(uPointer, pointerX, pointerY);
    gl.uniform3f(uTint, activeTint.r, activeTint.g, activeTint.b);

    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    if (!reduced && running) {
      rafId = requestAnimationFrame(draw);
    }
  };

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      running = false;
      cancelAnimationFrame(rafId);
    } else if (!reduced && !running) {
      running = true;
      rafId = requestAnimationFrame(draw);
    }
  });

  draw();
}
