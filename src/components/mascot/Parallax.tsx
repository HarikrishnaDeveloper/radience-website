"use client";

import React, { useEffect, useRef } from "react";

interface ParallaxSceneProps extends React.HTMLAttributes<HTMLElement> {
  /**
   * "exit": scroll progress runs 0 to 1 as the scene leaves through the top.
   * "enter": runs 1 to 0 as the scene rises into view.
   */
  mode?: "exit" | "enter";
}

/**
 * Publishes smoothed pointer (--px, --py: -1..1) and scroll (--sp: 0..1)
 * values as CSS variables. Layers inside consume them at their own depth.
 */
export function ParallaxScene({ mode = "exit", children, ...rest }: ParallaxSceneProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let visible = false;
    let first = true;
    const pointer = { x: 0, y: 0 };
    const now = { x: 0, y: 0, s: 0 };

    const tick = () => {
      const box = el.getBoundingClientRect();
      const raw =
        mode === "exit"
          ? -box.top / box.height
          : 1 - (window.innerHeight - box.top) / Math.min(box.height, window.innerHeight);
      const scroll = Math.max(0, Math.min(1, raw));
      const before = `${now.x.toFixed(4)}${now.y.toFixed(4)}${now.s.toFixed(4)}`;
      now.x += (pointer.x - now.x) * 0.08;
      now.y += (pointer.y - now.y) * 0.08;
      now.s += (scroll - now.s) * (first ? 1 : 0.18);
      if (first || before !== `${now.x.toFixed(4)}${now.y.toFixed(4)}${now.s.toFixed(4)}`) {
        el.style.setProperty("--px", now.x.toFixed(4));
        el.style.setProperty("--py", now.y.toFixed(4));
        el.style.setProperty("--sp", now.s.toFixed(4));
      }
      first = false;
      if (visible) frame = requestAnimationFrame(tick);
    };

    const onPointer = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(tick);
    });
    observer.observe(el);
    window.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointer);
    };
  }, [mode]);

  return (
    <section ref={ref} {...rest}>
      {children}
    </section>
  );
}

interface ParallaxLayerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Pixels travelled when the pointer reaches the edge of the window. */
  pointer?: number;
  /** Pixels travelled over the full scroll progress (negative moves up). */
  scroll?: number;
}

export function ParallaxLayer({
  pointer = 0,
  scroll = 0,
  className = "",
  style,
  children,
  ...rest
}: ParallaxLayerProps) {
  return (
    <div
      className={`parallax-layer ${className}`}
      style={
        {
          "--layer-pointer": `${pointer}px`,
          "--layer-scroll": `${scroll}px`,
          ...style,
        } as React.CSSProperties
      }
      {...rest}
    >
      {children}
    </div>
  );
}
