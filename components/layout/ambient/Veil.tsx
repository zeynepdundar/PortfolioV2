"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { useCanvasLoop, type Live, type Palette, type Scene } from "./useCanvasLoop";

/**
 * The page's paper: a few wide, slow ribbons of warm neutrals (sand, cream,
 * taupe) over the cream background, with a fixed grain on top. One warm
 * family, visible enough to give the page a living surface.
 */

// The ribbons are blurred by ~56px, so a quarter of the screen's resolution
// looks the same and is about 1/16th of the pixels (1/64th on a retina
// screen). They drift slowly, so 30 frames a second is plenty.
const RESOLUTION = 0.25;
const FPS = 30;
const BLUR = 56;

// Share of ribbon strength kept once the header has scrolled away.
const VEIL_FLOOR = 0.25;

// Static paper grain, generated once and tiled. It needs full resolution, so
// it lives in its own still layer instead of the low-resolution canvas. The
// blend is baked in: ink specks with their own alpha (what "multiply" did on
// paper, "screen" in the dark), so the layer composites without a blend mode,
// which would make the browser re-blend the whole screen on every scroll.
function renderGrain(dark: boolean): string {
  const n = 160;
  const c = document.createElement("canvas");
  c.width = c.height = n;
  const g = c.getContext("2d")!;
  const img = g.createImageData(n, n);
  const ink = dark ? 255 : 0;
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.random();
    img.data[i] = img.data[i + 1] = img.data[i + 2] = ink;
    img.data[i + 3] = Math.round((dark ? v : 1 - v) * 255);
  }
  g.putImageData(img, 0, 0);
  return c.toDataURL();
}

function veil(ctx: CanvasRenderingContext2D, pal: Palette, size: () => { w: number; h: number }, live: Live): Scene {
  // Greige rather than sand: blue kept close to red/green so it does not read yellow.
  const sand = pal.dark ? "128,116,108" : "221,211,203";
  const cream = pal.dark ? "88,84,82" : "246,242,239";
  const taupe = pal.dark ? "122,106,102" : "212,198,192";
  // Just a hint of colour within the warm family: a dusty powder that
  // echoes the burgundy accent, and a breath of lavender at the bottom.
  const powder = pal.dark ? "130,96,104" : "234,202,208";
  const lavender = pal.dark ? "108,100,130" : "212,202,234";
  const scale = pal.dark ? 0.45 : 1;

  // Wide, slow ribbons. Cream runs between the darker tones so they melt into
  // each other instead of meeting as stripes.
  const bands = [
    { y: 0.1, amp: 0.08, len: 1.2, speed: 0.06, width: 240, rgb: sand, a: 0.56 },
    { y: 0.22, amp: 0.07, len: 0.9, speed: -0.045, width: 170, rgb: cream, a: 0.56 },
    { y: 0.32, amp: 0.1, len: 1.0, speed: 0.04, width: 250, rgb: taupe, a: 0.48 },
    { y: 0.46, amp: 0.06, len: 1.5, speed: -0.05, width: 180, rgb: powder, a: 0.4 },
  ];
  // Eased copy of live.intensity, so moving between pages cross-fades.
  let level = live.intensity;

  return {
    frame(dt, t) {
      const { w, h } = size();
      ctx.clearRect(0, 0, w, h);
      level += (live.intensity - level) * Math.min(1, dt * 1.5);
      if (level <= 0.001) return;
      // Full strength stays with the hero for longer; the faint page-header
      // version recedes sooner so reading areas stay plain.
      const reach = live.intensity >= 1 ? 1 : 0.6;
      // How far we've scrolled past the header (0 = top, 1 = past it).
      const past = Math.min(1, window.scrollY / (h * reach));
      // The ribbons recede while reading but never vanish: a page that goes
      // flat white below the fold feels unfinished.
      const fade = (1 - past * (1 - VEIL_FLOOR)) * level;

      // Low pools of tone at the bottom edge, so the lower part of every
      // screen has the same surface as the top.
      const pool = (0.16 + 0.1 * past) * level * scale;
      const pools = [
        { x: w * (0.15 + 0.08 * Math.sin(t * 0.03)), rgb: taupe, r: Math.max(w, h) * 0.55 },
        { x: w * (0.85 + 0.08 * Math.sin(t * 0.025 + 2)), rgb: lavender, r: Math.max(w, h) * 0.6 },
      ];
      for (const p of pools) {
        const y = h * 1.08;
        const k = p.rgb === lavender ? 1.3 : 1;
        const g = ctx.createRadialGradient(p.x, y, 0, p.x, y, p.r);
        g.addColorStop(0, `rgba(${p.rgb},${pool * k})`);
        g.addColorStop(0.5, `rgba(${p.rgb},${pool * k * 0.4})`);
        g.addColorStop(1, `rgba(${p.rgb},0)`);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      ctx.save();
      // The filter works in canvas pixels, so it scales with the resolution.
      ctx.filter = `blur(${BLUR * RESOLUTION}px)`;
      ctx.lineCap = "round";
      for (const b of bands) {
        ctx.beginPath();
        for (let x = -150; x <= w + 150; x += 24) {
          const k = (x / w) * Math.PI * 2 * b.len;
          const y =
            h * b.y +
            Math.sin(k + t * b.speed * 6) * h * b.amp +
            Math.sin(k * 0.5 - t * b.speed * 4) * h * b.amp * 0.5;
          if (x === -150) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const a = b.a * scale * fade * (0.8 + 0.2 * Math.sin(t * 0.2 + b.y * 10));
        ctx.strokeStyle = `rgba(${b.rgb},${a})`;
        ctx.lineWidth = b.width;
        ctx.stroke();
      }
      ctx.restore();
    },
  };
}

export default function Veil({ intensity }: { intensity: number }) {
  const ref = useCanvasLoop(veil, intensity, { resolution: RESOLUTION, fps: FPS });
  const dark = useTheme().resolvedTheme === "dark";
  const grainRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (grainRef.current) grainRef.current.style.backgroundImage = `url(${renderGrain(dark)})`;
  }, [dark]);

  return (
    <>
      <canvas ref={ref} className="absolute inset-0" />
      {/* Grain stays constant: it is the paper, not part of the colour. */}
      <div
        ref={grainRef}
        className="absolute inset-0 transition-opacity duration-1000"
        style={{ opacity: (dark ? 0.05 : 0.02) * Math.min(1, intensity * 1.5) }}
      />
    </>
  );
}
