"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

/** Source artwork size. All coordinates below are in these pixels. */
const ART = { width: 720, height: 953 };
/** Extra canvas around the artwork so displaced pixels are never clipped. */
const PAD = 0.06;

const EYES = { x: 197, y: 298, width: 369, height: 186 };
const MOUTH = { x: 334, y: 407, width: 126, height: 92 };

const VERTEX = `#version 300 es
in vec2 position;
out vec2 v;
void main() {
  v = vec2(position.x, 1.0 - position.y);
  gl_Position = vec4(position * 2.0 - 1.0, 0.0, 1.0);
}`;

/**
 * Turns the flat artwork into a 2.5D figure: each area is given a depth (the
 * face bulges towards the viewer, the feet stay planted) and shifts by that
 * depth as the robot looks around. The irises get an extra shift of their own.
 */
const FRAGMENT = `#version 300 es
precision highp float;
in vec2 v;
out vec4 color;
uniform sampler2D art;
uniform vec2 look;
uniform float gaze;
uniform float time;
const vec2 SIZE = vec2(720.0, 953.0);

float dome(vec2 p, vec2 c, vec2 r) {
  return 1.0 - smoothstep(0.0, 1.0, length((p - c) / r));
}
float eye(vec2 p, vec2 c, vec2 r) {
  return 1.0 - smoothstep(0.5, 1.0, length((p - c) / r));
}

void main() {
  vec2 p = (v * (1.0 + 2.0 * ${PAD}) - ${PAD}) * SIZE;

  float depth = 0.9 * dome(p, vec2(320.0, 300.0), vec2(540.0, 420.0))
    + 0.55 * dome(p, vec2(375.0, 355.0), vec2(270.0, 220.0))
    + 0.3 * (1.0 - smoothstep(560.0, 900.0, p.y))
    + 0.5 * dome(p, vec2(660.0, 520.0), vec2(190.0, 190.0))
    + 0.25 * dome(p, vec2(290.0, 690.0), vec2(150.0, 170.0));
  p -= look * depth * vec2(24.0, 18.0);

  // Tassel and cape sway
  p.x -= sin(time * 1.7 + p.y * 0.012) * 8.0 * dome(p, vec2(45.0, 320.0), vec2(75.0, 130.0));
  p.x -= sin(time * 1.3 + p.y * 0.02) * 9.0 * dome(p, vec2(85.0, 800.0), vec2(110.0, 170.0));
  p.x -= sin(time * 1.3 + 1.0 + p.y * 0.02) * 6.0 * dome(p, vec2(550.0, 760.0), vec2(80.0, 130.0));

  float iris = max(eye(p, vec2(285.0, 407.0), vec2(66.0, 62.0)),
                   eye(p, vec2(487.0, 367.0), vec2(58.0, 58.0)));
  p -= look * iris * gaze * vec2(9.0, 7.0);

  vec2 uv = p / SIZE;
  vec2 inside = step(vec2(0.0), uv) * step(uv, vec2(1.0));
  color = texture(art, uv) * inside.x * inside.y;
}`;

function loadImage(src: string) {
  const img = new window.Image();
  img.src = src;
  return img.decode().then(() => img);
}

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

interface RobotProps {
  className?: string;
  /** Preload the artwork; use for the hero only. */
  priority?: boolean;
  /** The robot hops and speaks whenever this value changes. */
  cue?: number | string;
}

export function Robot({ className = "", priority = false, cue }: RobotProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const talkRef = useRef<(() => void) | null>(null);
  const [live, setLive] = useState(false);

  const greet = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    talkRef.current?.();
    bodyRef.current?.animate(
      [
        { transform: "translateY(0) scale(1)" },
        { transform: "translateY(0) scale(1.03, 0.96)", offset: 0.18 },
        { transform: "translateY(-7%) scale(0.98, 1.03)", offset: 0.48 },
        { transform: "translateY(0) scale(1.02, 0.98)", offset: 0.82 },
        { transform: "translateY(0) scale(1)" },
      ],
      { duration: 620, easing: "cubic-bezier(0.3, 0, 0.3, 1)" }
    );
  }, []);

  const lastCue = useRef(cue);
  useEffect(() => {
    if (lastCue.current === cue) return;
    lastCue.current = cue;
    greet();
  }, [cue, greet]);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Without WebGL2 the plain image simply stays in place.
    const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true });
    if (!gl) return;

    let disposed = false;
    let ready = false;
    let visible = false;
    let frame = 0;
    let blinkTimer: ReturnType<typeof setTimeout> | undefined;
    let busy = false;
    let eyesOpen = true;
    const target = { x: 0, y: 0 };
    const look = { x: 0, y: 0 };
    let lastPointer = -Infinity;

    const program = gl.createProgram();
    for (const [type, source] of [
      [gl.VERTEX_SHADER, VERTEX],
      [gl.FRAGMENT_SHADER, FRAGMENT],
    ] as const) {
      const shader = gl.createShader(type);
      if (!shader) return;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]),
      gl.STATIC_DRAW
    );
    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uLook = gl.getUniformLocation(program, "look");
    const uGaze = gl.getUniformLocation(program, "gaze");
    const uTime = gl.getUniformLocation(program, "time");

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);

    const patch = (source: TexImageSource, x: number, y: number) => {
      if (disposed) return;
      gl.texSubImage2D(gl.TEXTURE_2D, 0, x, y, gl.RGBA, gl.UNSIGNED_BYTE, source);
      gl.generateMipmap(gl.TEXTURE_2D);
    };

    const render = (now: number) => {
      frame = requestAnimationFrame(render);
      if (now - lastPointer > 4000) {
        // Nobody is steering (touch devices, idle mouse): look around slowly.
        target.x = Math.sin(now / 1900) * 0.6;
        target.y = Math.sin(now / 2700) * 0.35;
      }
      look.x += (target.x - look.x) * 0.07;
      look.y += (target.y - look.y) * 0.07;
      gl.uniform2f(uLook, look.x, look.y);
      gl.uniform1f(uGaze, eyesOpen ? 1 : 0);
      gl.uniform1f(uTime, (now / 1000) % 1000);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const updateLoop = () => {
      cancelAnimationFrame(frame);
      if (ready && visible && !disposed) frame = requestAnimationFrame(render);
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const onPointer = (event: PointerEvent) => {
      if (event.pointerType === "touch" || !visible) return;
      const box = root.getBoundingClientRect();
      const x = (event.clientX - (box.left + box.width * 0.5)) / (window.innerWidth * 0.5);
      const y = (event.clientY - (box.top + box.height * 0.38)) / (window.innerHeight * 0.5);
      target.x = Math.max(-1, Math.min(1, x));
      target.y = Math.max(-1, Math.min(1, y));
      lastPointer = performance.now();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateLoop();
    });
    visibility.observe(root);
    window.addEventListener("pointermove", onPointer, { passive: true });

    const start = async () => {
      const [art, half, closed, mouthHalf, mouthShut] = await Promise.all(
        ["robot", "eyes-half", "eyes-closed", "mouth-half", "mouth-shut"].map((name) =>
          loadImage(`/mascot/${name}.webp`)
        )
      );
      const [eyesArt, mouthArt] = await Promise.all([
        createImageBitmap(art, EYES.x, EYES.y, EYES.width, EYES.height),
        createImageBitmap(art, MOUTH.x, MOUTH.y, MOUTH.width, MOUTH.height),
      ]);
      if (disposed) return;

      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, art);
      gl.generateMipmap(gl.TEXTURE_2D);
      resize();
      ready = true;
      setLive(true);
      updateLoop();

      const blink = async () => {
        if (!busy && visible) {
          busy = true;
          patch(half, EYES.x, EYES.y);
          await wait(50);
          eyesOpen = false;
          patch(closed, EYES.x, EYES.y);
          await wait(90);
          eyesOpen = true;
          patch(half, EYES.x, EYES.y);
          await wait(50);
          patch(eyesArt, EYES.x, EYES.y);
          busy = false;
        }
        if (!disposed) blinkTimer = setTimeout(blink, 2200 + Math.random() * 2800);
      };
      blinkTimer = setTimeout(blink, 1600);

      talkRef.current = async () => {
        if (busy) return;
        busy = true;
        for (const shape of [mouthShut, mouthArt, mouthHalf, mouthArt, mouthShut, mouthHalf]) {
          patch(shape, MOUTH.x, MOUTH.y);
          await wait(95);
        }
        patch(mouthArt, MOUTH.x, MOUTH.y);
        busy = false;
      };
    };
    start().catch(() => {
      /* The static image remains visible. */
    });

    const onLost = () => {
      ready = false;
      cancelAnimationFrame(frame);
      setLive(false);
    };
    canvas.addEventListener("webglcontextlost", onLost);

    return () => {
      disposed = true;
      talkRef.current = null;
      clearTimeout(blinkTimer);
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
      window.removeEventListener("pointermove", onPointer);
      canvas.removeEventListener("webglcontextlost", onLost);
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  return (
    <div ref={rootRef} className={`relative ${className}`} onClick={greet}>
      <div ref={bodyRef} className="relative origin-bottom">
        <Image
          src="/mascot/robot.webp"
          alt="Radience robot mascot in a graduation cap, holding a book and pointing upwards"
          width={ART.width}
          height={ART.height}
          priority={priority}
          unoptimized
          draggable={false}
          className={`block h-auto w-full select-none ${live ? "opacity-0" : ""}`}
        />
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`pointer-events-none absolute ${live ? "" : "opacity-0"}`}
          style={{
            left: `${-PAD * 100}%`,
            top: `${-PAD * 100}%`,
            width: `${(1 + 2 * PAD) * 100}%`,
            height: `${(1 + 2 * PAD) * 100}%`,
          }}
        />
      </div>
    </div>
  );
}
