import { useEffect, useRef, useState } from 'react';
import type { PortraitAssetPair } from '../data/portfolio';
import { computeAlignedImageRect } from '../utils/imageAlignment';
import { prefersReducedMotion } from '../utils/animationConfig';

interface TransformationSectionProps {
  pair: PortraitAssetPair;
  isMobile: boolean;
  progress: number;
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 v_uv;

  uniform sampler2D u_humanTex;
  uniform sampler2D u_helmetTex;
  uniform vec2 u_resolution;
  uniform vec4 u_drawRect; // x, y, width, height in CSS pixels (top-left origin)
  uniform float u_progress;
  uniform float u_time;
  uniform vec2 u_pointer;
  uniform float u_reducedMotion;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float valueNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += amp * valueNoise(p);
      p = rot * p * 2.04 + vec2(1.7, 9.2);
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    // Convert WebGL bottom-left UV into top-left CSS pixel coordinates
    vec2 pixelPos = vec2(v_uv.x * u_resolution.x, (1.0 - v_uv.y) * u_resolution.y);
    vec2 imgUv = (pixelPos - u_drawRect.xy) / u_drawRect.zw;

    // Outside aligned portrait bounds -> pure studio white
    if (imgUv.x < 0.0 || imgUv.x > 1.0 || imgUv.y < 0.0 || imgUv.y > 1.0) {
      gl_FragColor = vec4(1.0, 1.0, 1.0, 1.0);
      return;
    }

    // Flip Y for texture sampling when UNPACK_FLIP_Y_WEBGL is false
    vec2 texUv = vec2(imgUv.x, imgUv.y);

    if (u_progress <= 0.001) {
      gl_FragColor = texture2D(u_humanTex, texUv);
      return;
    }
    if (u_progress >= 0.999) {
      gl_FragColor = texture2D(u_helmetTex, texUv);
      return;
    }

    if (u_reducedMotion > 0.5) {
      vec4 h = texture2D(u_humanTex, texUv);
      vec4 r = texture2D(u_helmetTex, texUv);
      gl_FragColor = mix(h, r, smoothstep(0.0, 1.0, u_progress));
      return;
    }

    // Organic domain-warped fluid field
    vec2 centered = imgUv - vec2(0.5, 0.42);
    float distCenter = length(centered * vec2(1.15, 0.95));

    vec2 q = vec2(
      fbm(imgUv * 3.4 + vec2(u_time * 0.14, -u_time * 0.08)),
      fbm(imgUv * 3.4 + vec2(5.2 - u_time * 0.11, 1.3 + u_time * 0.12))
    );
    float fluid = fbm(imgUv * 4.2 + 1.65 * q);

    // Subtle cursor fluid ripple
    float pointerDist = length((imgUv - u_pointer) * vec2(1.4, 1.0));
    float ripple = exp(-pointerDist * 6.5) * 0.11 * sin(pointerDist * 18.0 - u_time * 3.2);

    // Combine top-down aerodynamic sweep + radial center bloom + organic fluid noise
    float sweep = (1.0 - imgUv.y) * 0.36 + (1.0 - clamp(distCenter, 0.0, 1.0)) * 0.28 + fluid * 0.48 + ripple;

    float threshold = mix(1.18, -0.18, u_progress);
    float mask = smoothstep(threshold - 0.11, threshold + 0.11, sweep);

    // Active liquid edge band for subtle distortion & racing accent glow
    float edge = clamp(4.0 * mask * (1.0 - mask), 0.0, 1.0);
    vec2 distort = (q - 0.5) * 0.018 * edge;
    vec2 warpedUv = clamp(texUv + distort, 0.001, 0.999);

    vec4 humanCol = texture2D(u_humanTex, warpedUv);
    vec4 helmetCol = texture2D(u_helmetTex, warpedUv);

    vec3 blended = mix(humanCol.rgb, helmetCol.rgb, mask);

    // Restrict iridescent red/blue velocity rim strictly to subject silhouette, keeping white studio pure
    float minLuma = min(
      dot(humanCol.rgb, vec3(0.299, 0.587, 0.114)),
      dot(helmetCol.rgb, vec3(0.299, 0.587, 0.114))
    );
    float subjectMask = clamp((0.97 - minLuma) * 6.0, 0.0, 1.0);

    vec3 racingRed = vec3(0.882, 0.024, 0.0);
    vec3 electricBlue = vec3(0.086, 0.294, 1.0);
    vec3 rimColor = mix(racingRed, electricBlue, clamp(q.x * 1.3, 0.0, 1.0));

    float activeEnvelope = sin(u_progress * 3.14159265);
    blended = mix(blended, rimColor, edge * subjectMask * activeEnvelope * 0.42);

    gl_FragColor = vec4(blended, 1.0);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function TransformationSection({ pair, isMobile, progress }: TransformationSectionProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(progress);
  const pointerRef = useRef({ x: 0.5, y: 0.45 });
  const isMobileRef = useRef(isMobile);
  const pairRef = useRef(pair);
  const [useFallback2D, setUseFallback2D] = useState(false);

  progressRef.current = progress;
  isMobileRef.current = isMobile;
  pairRef.current = pair;

  // WebGL Fluid Mask Renderer
  useEffect(() => {
    if (useFallback2D) return;
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: true,
      powerPreference: 'high-performance',
    });

    if (!gl) {
      setUseFallback2D(true);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setUseFallback2D(true);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      setUseFallback2D(true);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setUseFallback2D(true);
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, 'a_position');
    const uHumanTex = gl.getUniformLocation(program, 'u_humanTex');
    const uHelmetTex = gl.getUniformLocation(program, 'u_helmetTex');
    const uResolution = gl.getUniformLocation(program, 'u_resolution');
    const uDrawRect = gl.getUniformLocation(program, 'u_drawRect');
    const uProgress = gl.getUniformLocation(program, 'u_progress');
    const uTime = gl.getUniformLocation(program, 'u_time');
    const uPointer = gl.getUniformLocation(program, 'u_pointer');
    const uReducedMotion = gl.getUniformLocation(program, 'u_reducedMotion');

    const createTexture = () => {
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      // 1x1 white placeholder until image arrives
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        1,
        1,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        new Uint8Array([255, 255, 255, 255])
      );
      return tex;
    };

    const humanTex = createTexture();
    const helmetTex = createTexture();
    let texturesReady = false;
    let disposed = false;

    const loadTexImage = (src: string, tex: WebGLTexture | null) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          if (disposed || !tex) return resolve();
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
          resolve();
        };
        img.onerror = () => resolve();
        img.src = src;
      });

    Promise.all([loadTexImage(pair.human, humanTex), loadTexImage(pair.helmet, helmetTex)]).then(
      () => {
        if (!disposed) {
          texturesReady = true;
        }
      }
    );

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      if (w === 0 || h === 0) return;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const startTime = performance.now();
    let rafId = 0;
    const reduced = prefersReducedMotion() ? 1 : 0;

    const render = (now: number) => {
      if (disposed) return;
      resize();
      const stageW = stage.clientWidth;
      const stageH = stage.clientHeight;
      const activePair = pairRef.current;
      const rect = computeAlignedImageRect(
        stageW,
        stageH,
        activePair.width,
        activePair.height,
        isMobileRef.current
      );

      gl.clearColor(1, 1, 1, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);

      if (texturesReady) {
        gl.useProgram(program);
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.enableVertexAttribArray(aPos);
        gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, humanTex);
        gl.uniform1i(uHumanTex, 0);

        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, helmetTex);
        gl.uniform1i(uHelmetTex, 1);

        gl.uniform2f(uResolution, stageW, stageH);
        gl.uniform4f(uDrawRect, rect.x, rect.y, rect.width, rect.height);
        gl.uniform1f(uProgress, progressRef.current);
        gl.uniform1f(uTime, (now - startTime) * 0.001);
        gl.uniform2f(uPointer, pointerRef.current.x, pointerRef.current.y);
        gl.uniform1f(uReducedMotion, reduced);

        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      gl.deleteTexture(humanTex);
      gl.deleteTexture(helmetTex);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [pair.human, pair.helmet, useFallback2D]);

  // 2D Canvas Fallback when WebGL is unavailable
  useEffect(() => {
    if (!useFallback2D) return;
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let disposed = false;
    const humanImg = new Image();
    const helmetImg = new Image();
    let loadedCount = 0;

    const onLoad = () => {
      loadedCount += 1;
    };
    humanImg.onload = onLoad;
    helmetImg.onload = onLoad;
    humanImg.src = pair.human;
    helmetImg.src = pair.helmet;

    let rafId = 0;
    const render2D = () => {
      if (disposed) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, h);

      if (loadedCount >= 2) {
        const rect = computeAlignedImageRect(
          w,
          h,
          pair.width,
          pair.height,
          isMobileRef.current
        );
        const p = progressRef.current;

        ctx.drawImage(humanImg, rect.x, rect.y, rect.width, rect.height);
        if (p > 0.001) {
          ctx.save();
          ctx.beginPath();
          const maxR = Math.hypot(rect.width, rect.height) * 0.72;
          const cx = rect.x + rect.width * 0.5;
          const cy = rect.y + rect.height * 0.36;
          ctx.arc(cx, cy, maxR * p, 0, Math.PI * 2);
          ctx.clip();
          ctx.drawImage(helmetImg, rect.x, rect.y, rect.width, rect.height);
          ctx.restore();
        }
      }

      rafId = window.requestAnimationFrame(render2D);
    };

    rafId = window.requestAnimationFrame(render2D);
    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
    };
  }, [pair, useFallback2D]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const draw = computeAlignedImageRect(
      rect.width,
      rect.height,
      pair.width,
      pair.height,
      isMobile
    );
    const localX = (e.clientX - rect.left - draw.x) / Math.max(draw.width, 1);
    const localY = (e.clientY - rect.top - draw.y) / Math.max(draw.height, 1);
    pointerRef.current = {
      x: Math.min(Math.max(localX, 0), 1),
      y: Math.min(Math.max(localY, 0), 1),
    };
  };

  return (
    <div
      ref={stageRef}
      className="transformation-stage"
      onPointerMove={handlePointerMove}
      aria-label="Interactive scroll transformation from Rajveersinh Zala human portrait to Red Bull Formula 1 helmet portrait"
    >
      <canvas ref={canvasRef} className="transformation-stage__canvas" />
      <noscript>
        <img
          src={pair.human}
          alt="Rajveersinh Zala portrait"
          className="transformation-stage__noscript"
        />
      </noscript>
    </div>
  );
}

