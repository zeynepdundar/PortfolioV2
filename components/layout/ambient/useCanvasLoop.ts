"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

export type Palette = { dark: boolean };

export type Scene = {
  resize?: (w: number, h: number) => void;
  frame: (dt: number, t: number) => void;
  /** Under reduced motion: draw the finished state once instead of animating. */
  settle?: () => void;
  destroy?: () => void;
};

/**
 * How a scene is rendered. A soft, blurred scene can draw at a fraction of the
 * screen's resolution and fewer frames a second: it looks the same, and the
 * browser has far less to do while the page scrolls.
 */
export type LoopOptions = { resolution?: number; fps?: number };

/** Values the page can change while a scene runs, without restarting it. */
export type Live = { intensity: number };

type Setup = (
  ctx: CanvasRenderingContext2D,
  palette: Palette,
  size: () => { w: number; h: number },
  live: Live,
) => Scene;

function paletteFor(dark: boolean): Palette {
  return { dark };
}

/**
 * Shared canvas plumbing for the ambient background layers: DPR-aware
 * sizing, a requestAnimationFrame loop with clamped dt, pausing while the tab
 * is hidden, and no animation under prefers-reduced-motion (a scene with
 * settle() draws its finished state instead).
 */
export function useCanvasLoop(setup: Setup, intensity = 1, options: LoopOptions = {}) {
  const { resolution, fps } = options;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const live = useRef<Live>({ intensity });

  useEffect(() => {
    live.current.intensity = intensity;
  }, [intensity]);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const scene = setup(ctx, paletteFor(resolvedTheme === "dark"), () => ({ w, h }), live.current);

    const resize = () => {
      const dpr = resolution ?? Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      scene.resize?.(w, h);
    };

    if (reduced) {
      // Scenes without a still state simply stay blank, as before.
      if (!scene.settle) return () => scene.destroy?.();
      resize();
      scene.settle();
      window.addEventListener("resize", resize);
      return () => {
        window.removeEventListener("resize", resize);
        scene.destroy?.();
      };
    }

    let raf = 0;
    let last = performance.now();
    let t = 0;
    const step = fps ? 1000 / fps : 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      // Skip frames until a step has passed (a little slack so 60Hz gives an even 30).
      if (step && now - last < step - 2) return;
      const dt = Math.min((now - last) / 1000, step ? step / 500 : 0.05);
      last = now;
      t += dt;
      scene.frame(dt, t);
    };
    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    resize();
    raf = requestAnimationFrame(loop);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      scene.destroy?.();
    };
    // `setup` is a module-level function per variant, so it never changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resolvedTheme]);

  return canvasRef;
}
