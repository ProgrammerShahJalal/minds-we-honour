"use client";

import { useEffect, useRef } from "react";

/**
 * SilkBackground — animated flowing silk / satin (WebGL).
 *
 * Raw fragment shader on a full-screen triangle, no library.
 * Deep emerald fabric with 2-4 large, soft, diagonal folds:
 * smooth broad highlights, deep shadows, a few thin bright
 * creases, and very subtle film grain. No wave lines, particles
 * or hard edges.
 *
 * Technique (per Shah Jalal's prompts, 2026-12-21): a cloth
 * height field built with strong domain warping (layered
 * low-frequency sine + value noise driven by time, second
 * bend pass, secondary crossing folds), lit from its surface
 * normal (finite differences) with sharpened diffuse and a
 * glossy specular ridge, so each fold has a lit side and a
 * shadow side like folded satin, not a soft aurora glow.
 * Thin crease ridges taper along the folds, highlights dim
 * behind centre/bottom text, grain is added in the shader.
 * Folds bend, drift and merge continuously with no visible
 * loop point or jumps; calm, but clearly moving in 2-3s.
 *
 * Layout: canvas fills its container (absolute, inset 0) and
 * follows the container's rounded corners (container has
 * overflow hidden). Layer order: canvas, then text, then photo.
 *
 * Performance: DPR capped at 1.5 (1 on small screens), ~30fps,
 * ResizeObserver sizing, paused off-screen (IntersectionObserver)
 * and when the tab is hidden, one static frame for
 * prefers-reduced-motion, CSS gradient in the same colours as
 * the no-WebGL fallback (see .silk-canvas panels in globals.css).
 */

const VERT = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG = `
precision highp float;

uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_seed;
uniform vec3 u_shadow;
uniform vec3 u_mid;
uniform vec3 u_highlight;
uniform float u_scale;
uniform float u_warp;
uniform float u_grain;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  // Two low-frequency octaves only: large cloth shapes, no
  // detail that could read as marble, swirls or haze.
  return 0.65 * noise(p) + 0.35 * noise(p * 2.03 + vec2(11.3, 7.9));
}

// Cloth height field. Returns (height, main band, envelope).
// Strong asymmetric domain warping (layered low-frequency sines
// + noise, then a second bend pass) twists 2-4 large DIAGONAL
// folds so they sweep, bend and merge like real satin instead
// of repeating as sine stripes or a soft aurora glow. A weaker
// secondary fold set crossing at another angle adds the
// irregularity cloth has. Crest amplitude varies along each
// fold (envelope) so ridges taper off instead of running
// uniform end to end. Everything drifts at incommensurate
// rates, so there is no visible loop point or reversal.
vec3 cloth(vec2 p, float t) {
  vec2 warp = vec2(
    0.55 * sin(p.y * 0.9 + t * 0.22)
      + 0.28 * sin(p.y * 1.9 - t * 0.13 + 1.7)
      + (fbm(p * 0.45 + vec2(3.1, t * 0.04)) - 0.5) * 1.9,
    0.42 * sin(p.x * 0.7 - t * 0.17 + 0.6)
      + 0.20 * sin(p.x * 1.6 + t * 0.11)
      + (fbm(p * 0.45 + vec2(8.4, -t * 0.03)) - 0.5) * 1.7
  );
  vec2 q = p + warp * u_warp;
  q += u_warp * vec2(
    0.38 * sin(q.y * 0.8 - t * 0.15 + 1.2),
    0.30 * sin(q.x * 0.6 + t * 0.12)
  );

  // Main diagonal folds.
  float d = q.x * 0.45 + q.y;
  float band = sin(d * 1.9 - t * 0.24 + 1.4 * sin(q.x * 0.55 + t * 0.10));
  // Secondary folds crossing at a different angle, weaker.
  float d2 = q.x * 0.9 - q.y * 0.35;
  float band2 = sin(d2 * 1.15 + t * 0.16 + 2.1);

  float along = q.x * 0.85 - q.y * 0.38;
  float envelope = smoothstep(
    0.22, 0.78, fbm(vec2(along * 0.45, 3.7 + t * 0.035))
  );

  float h = pow(0.5 + 0.5 * band, 1.6) * (0.45 + 0.55 * envelope)
    + 0.22 * pow(0.5 + 0.5 * band2, 2.0);
  return vec3(h, band, envelope);
}

void main() {
  // Aspect-correct coordinates (u_res is the canvas size in
  // device pixels): dividing by the smaller dimension keeps
  // folds unstretched on wide panels like the footer.
  vec2 uv = (gl_FragCoord.xy * 2.0 - u_res) / min(u_res.x, u_res.y);
  vec2 uv01 = gl_FragCoord.xy / u_res;

  // Rotate so the folds run diagonally across the panel.
  float ang = -0.5;
  mat2 rot = mat2(cos(ang), sin(ang), -sin(ang), cos(ang));
  vec2 p = rot * uv * u_scale + u_seed;
  float t = u_time;

  // Height field + normal from finite differences. Lighting is
  // derived from the surface, not colour blending: each fold
  // gets a lit side and a shadow side with a fairly sharp
  // transition, plus a glossy specular ridge. That is what
  // makes it read as folded satin instead of blurred glow.
  vec3 c = cloth(p, t);
  float e = 0.035;
  float hx = cloth(p + vec2(e, 0.0), t).x;
  float hy = cloth(p + vec2(0.0, e), t).x;
  vec3 normal = normalize(vec3(
    -(hx - c.x) / e * 1.1,
    -(hy - c.x) / e * 1.1,
    1.0
  ));
  vec3 lightDir = normalize(vec3(-0.5, 0.72, 0.62));
  float diffuse = max(dot(normal, lightDir), 0.0);
  // Sharpened diffuse: shadow side stays deep, lit side lifts
  // quickly, like light raking across real fabric.
  float lit = smoothstep(0.18, 0.78, diffuse);
  vec3 halfVec = normalize(lightDir + vec3(0.0, 0.0, 1.0));
  float ndh = max(dot(normal, halfVec), 0.0);
  float specular = pow(ndh, 36.0) * 0.55 + pow(ndh, 90.0) * 0.6;

  // Readability: dim highlights behind the centre text and the
  // bottom links (soft masks, subtle on every panel).
  vec2 centred = (uv01 - vec2(0.5, 0.52)) * vec2(1.4, 2.2);
  float centreMask = exp(-dot(centred, centred) * 2.4);
  float bottomMask = smoothstep(0.24, 0.0, uv01.y);
  float dimMask = clamp(centreMask * 0.7 + bottomMask * 0.8, 0.0, 1.0);
  specular *= 1.0 - 0.55 * dimMask;

  // Fabric colours by height, gated by the lit side so the
  // highlight only appears where the fold actually catches
  // light. Deep shadow dominates; no pale mint, no haze.
  float h = c.x;
  vec3 col = mix(u_shadow, u_mid, smoothstep(0.05, 0.55, h));
  col = mix(col, u_highlight, smoothstep(0.5, 0.95, h * (0.35 + 0.85 * lit)));
  col *= 0.5 + 0.8 * lit;

  // Glossy specular sheen along the fold ridges.
  col += u_highlight * specular * 0.5;

  // A few thin, bright crease ridges that taper with the
  // envelope along the fold.
  float crease = pow(max(c.y, 0.0), 28.0) * c.z;
  col += u_highlight * crease * 0.3 * (1.0 - 0.5 * dimMask);

  // Gentle edge deepening, like light falling off real fabric,
  // plus the readability dimming.
  col *= 1.0 - 0.16 * smoothstep(0.8, 2.6, length(uv));
  col *= 1.0 - 0.22 * dimMask;

  // Very subtle film grain, animated so it never looks printed.
  float grain = hash(gl_FragCoord.xy + fract(t) * 371.0) - 0.5;
  col += grain * u_grain;

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

export type SilkColors = {
  shadow?: string;
  mid?: string;
  highlight?: string;
};

type SilkBackgroundProps = {
  /** Per-panel offset so no two panels flow alike. */
  seed?: number;
  /** Fabric colours (hex). Defaults match the reference. */
  colors?: SilkColors;
  /** Flow speed multiplier. 1 = calm, clearly moving in 2-3s. */
  speed?: number;
  /** Fold scale. Lower = larger folds. */
  scale?: number;
  /** Domain-warp strength. Higher = folds bend and merge more. */
  warpStrength?: number;
  /** Film grain amount. 0.035 is very subtle. */
  grain?: number;
};

const DEFAULT_COLORS: Required<SilkColors> = {
  shadow: "#011610",
  mid: "#0B5A42",
  highlight: "#2E9E76",
};

function hexToRgb(hex: string): [number, number, number] {
  const value = hex.replace("#", "");
  const int = parseInt(
    value.length === 3
      ? value.split("").map((c) => c + c).join("")
      : value,
    16,
  );
  return [
    ((int >> 16) & 255) / 255,
    ((int >> 8) & 255) / 255,
    (int & 255) / 255,
  ];
}

export function SilkBackground({
  seed = 0,
  colors,
  speed = 1,
  scale = 1,
  warpStrength = 1,
  grain = 0.035,
}: SilkBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shadow = colors?.shadow ?? DEFAULT_COLORS.shadow;
  const mid = colors?.mid ?? DEFAULT_COLORS.mid;
  const highlight = colors?.highlight ?? DEFAULT_COLORS.highlight;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    }) as WebGLRenderingContext | null;

    if (!gl) {
      // No WebGL: hide the canvas, the panel's CSS gradient in
      // the same colours shows instead.
      canvas.style.display = "none";
      return;
    }

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vert = compile(gl.VERTEX_SHADER, VERT);
    const frag = compile(gl.FRAGMENT_SHADER, FRAG);
    const program = gl.createProgram();
    if (!vert || !frag || !program) {
      canvas.style.display = "none";
      return;
    }
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      canvas.style.display = "none";
      return;
    }
    gl.useProgram(program);

    // Full-screen triangle.
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    const aPos = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "u_res");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uSeed = gl.getUniformLocation(program, "u_seed");
    gl.uniform2f(uSeed, seed * 7.31, seed * 3.97);
    gl.uniform3fv(
      gl.getUniformLocation(program, "u_shadow"),
      hexToRgb(shadow),
    );
    gl.uniform3fv(gl.getUniformLocation(program, "u_mid"), hexToRgb(mid));
    gl.uniform3fv(
      gl.getUniformLocation(program, "u_highlight"),
      hexToRgb(highlight),
    );
    gl.uniform1f(gl.getUniformLocation(program, "u_scale"), scale);
    gl.uniform1f(gl.getUniformLocation(program, "u_warp"), warpStrength);
    gl.uniform1f(gl.getUniformLocation(program, "u_grain"), grain);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let raf = 0;
    let running = false;
    let visible = false;
    let lastFrame = 0;
    const start = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const cap = rect.width < 640 ? 1 : 1.5;
      const dpr = Math.min(window.devicePixelRatio || 1, cap);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const draw = (now: number) => {
      resize();
      gl.uniform2f(uRes, canvas.width, canvas.height);
      // Seed also offsets the phase per panel.
      gl.uniform1f(uTime, ((now - start) / 1000) * speed + seed * 13.7);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (now: number) => {
      if (!running) return;
      raf = requestAnimationFrame(loop);
      // ~30fps is plenty for silk and halves the GPU cost.
      if (now - lastFrame < 33) return;
      lastFrame = now;
      draw(now);
    };

    const setRunning = () => {
      const shouldRun = visible && !document.hidden && !reducedMotion;
      if (shouldRun && !running) {
        running = true;
        raf = requestAnimationFrame(loop);
      } else if (!shouldRun && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    };

    const intersection = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
        setRunning();
      },
      { rootMargin: "120px" },
    );
    intersection.observe(canvas);

    const onVisibility = () => setRunning();
    document.addEventListener("visibilitychange", onVisibility);

    const resizeObserver = new ResizeObserver(() => {
      if (reducedMotion || !running) draw(performance.now());
    });
    resizeObserver.observe(canvas);

    // Paint the first frame immediately on mount, before any
    // observer callback, so the panel is never flat black.
    canvas.style.display = "";
    draw(performance.now());

    if (reducedMotion) {
      // One static frame of silk, no motion.
      draw(start + 40000);
    }

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      intersection.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      // NOTE: never loseContext() here. React StrictMode mounts,
      // unmounts and remounts the same canvas in dev; a lost
      // context is returned again by getContext and every shader
      // compile then fails, leaving the flat fallback (the
      // 2026-12-21 black-panel bug). Free GL objects only.
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vert);
      gl.deleteShader(frag);
    };
  }, [seed, shadow, mid, highlight, speed, scale, warpStrength, grain]);

  return (
    <canvas
      ref={canvasRef}
      className="silk-canvas"
      aria-hidden="true"
    />
  );
}
