"use client";

import { useCanvasLoop, type Live, type Palette, type Scene } from "./useCanvasLoop";

/**
 * Four engraved anemones in the margins (one on the right edge, a pair in the
 * bottom-right corner, one in the bottom-left), very faint, each with a short
 * shoot from its base. On first load they grow once, staggered, from the stem
 * up through a soft edge (public/images/botanical/anemone.png, tinted to the
 * theme's ink), then everything stays still.
 *
 * Finished strokes are kept on an offscreen "paper" so each frame only draws
 * what is still growing. Under reduced motion the finished state is drawn at
 * once.
 */

const SRC = "/images/botanical/anemone.png";
const IMG_W = 468;
const IMG_H = 646;
/** Where the stem leaves the bottom of the image, as a share of its width. */
const STEM_X = 0.46;
/** The page content column (max-w-6xl); shoots shy away from it. */
const CONTENT_W = 1152;

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const ease = (p: number) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);

type Flower = {
  x: number;
  y: number;
  angle: number; // 0 = growing straight up; clockwise in radians
  height: number;
  mirror: boolean;
  start: number;
  dur: number;
  done: boolean;
  sprouted?: boolean;
};

type Shoot = {
  x: number;
  y: number;
  dir: number; // heading in radians (canvas: 0 = right, π/2 = down)
  curl: number;
  width: number;
  steps: number;
  maxSteps: number;
  every: number;
  wait: number;
};

function botanical(
  ctx: CanvasRenderingContext2D,
  pal: Palette,
  size: () => { w: number; h: number },
  live: Live,
): Scene {
  const ink = pal.dark ? "214,186,192" : "86,52,60";
  const lineAlpha = pal.dark ? 0.12 : 0.15;
  const flowerAlpha = pal.dark ? 0.15 : 0.18;

  const paper = document.createElement("canvas");
  const pctx = paper.getContext("2d")!;
  let sprite: HTMLCanvasElement | null = null;
  const tmp = document.createElement("canvas");
  const tctx = tmp.getContext("2d")!;

  let flowers: Flower[] = [];
  let shoots: Shoot[] = [];
  let grown = 0;
  let cap = 0;
  let shownW = 0;
  let shownH = 0;
  let dirty = true;
  /** Page level as currently painted (eased towards live.intensity). */
  let shown = live.intensity;
  let settleWhenReady = false;

  const contentBox = (w: number) => {
    if (w < 1100) return null;
    const left = (w - CONTENT_W) / 2 + 24;
    return { left, right: w - left };
  };

  /**
   * Four fixed spots, asymmetric and kept to the right and lower left: one on
   * the right edge, a pair rising in the bottom-right corner and one in the
   * bottom-left corner. Positions are base points of the stems (as shares of
   * the viewport), heights are shares of its height. Phones keep the two
   * bottom corners only, smaller.
   */
  const SPOTS = [
    { x: 1, dx: -62, y: 0.56, height: 0.27, angle: -0.08, mirror: false, start: 0.3 },
    { x: 1, dx: -118, y: 0.82, height: 0.27, angle: 0.06, mirror: true, start: 1.4 },
    { x: 1, dx: -150, y: 1, dy: 10, height: 0.3, angle: -0.12, mirror: false, start: 2.3 },
    // clear of the social dock in the bottom-left corner
    { x: 0, dx: 64, y: 1, dy: 10, height: 0.24, angle: 0.18, mirror: true, start: 3.1 },
  ];

  function layout() {
    const { w, h } = size();
    const small = w < 640;
    // Between phone and wide desktop the margins are narrow: shrink to fit.
    const fit = small ? 0.66 : w < 1100 ? 0.8 : 1;
    const spots = small ? [SPOTS[2], SPOTS[3]] : SPOTS;
    flowers = spots.map((p) => ({
      x: p.x * w + p.dx * fit,
      y: p.y * h + (p.dy ?? 0),
      angle: p.angle,
      height: p.height * h * fit,
      mirror: p.mirror,
      start: p.start,
      dur: 6.5,
      done: false,
    }));
    shoots = [];
    grown = 0;
    cap = small ? 120 : 360;
    pctx.clearRect(0, 0, paper.width, paper.height);
    dirty = true;
  }

  /** A short shoot from a flower's base: grows once with it, then stops. */
  function shootFrom(f: Flower) {
    shoots.push({
      x: f.x,
      y: f.y,
      dir: f.angle + (f.mirror ? -1 : 1) * rand(0.35, 0.7) - Math.PI / 2,
      curl: rand(-0.03, 0.03),
      width: rand(0.7, 1),
      steps: 0,
      maxSteps: Math.round(rand(28, 55)),
      every: rand(0.09, 0.14),
      wait: rand(0.5, 1.5),
    });
  }

  function leaf(x: number, y: number, dir: number, side: number) {
    const a = dir + side * rand(0.7, 1.2);
    const len = rand(6, 13);
    const tx = x + Math.cos(a) * len;
    const ty = y + Math.sin(a) * len;
    const n = len * 0.32;
    const nx = -Math.sin(a) * n;
    const ny = Math.cos(a) * n;
    const mx = (x + tx) / 2;
    const my = (y + ty) / 2;
    pctx.beginPath();
    pctx.moveTo(x, y);
    pctx.quadraticCurveTo(mx + nx, my + ny, tx, ty);
    pctx.quadraticCurveTo(mx - nx, my - ny, x, y);
    pctx.stroke();
  }

  /** Advance one shoot by one step, drawing onto the paper. */
  function step(s: Shoot): boolean {
    const { w, h } = size();
    const box = contentBox(w);
    s.dir += s.curl + rand(-0.22, 0.22);
    const len = rand(3, 6);
    const nx = s.x + Math.cos(s.dir) * len;
    const ny = s.y + Math.sin(s.dir) * len;

    pctx.strokeStyle = `rgba(${ink},${lineAlpha})`;
    pctx.lineWidth = s.width;
    pctx.lineCap = "round";
    pctx.beginPath();
    pctx.moveTo(s.x, s.y);
    pctx.lineTo(nx, ny);
    pctx.stroke();

    s.x = nx;
    s.y = ny;
    s.steps++;
    s.width = Math.max(0.35, s.width * 0.994);
    grown++;

    if (s.steps > 6 && Math.random() < 0.07) {
      pctx.lineWidth = 0.6;
      leaf(s.x, s.y, s.dir, Math.random() < 0.5 ? -1 : 1);
    }
    if (s.steps > 10 && Math.random() < 0.035 && grown < cap) {
      shoots.push({
        ...s,
        dir: s.dir + (Math.random() < 0.5 ? -1 : 1) * rand(0.45, 0.9),
        curl: -s.curl + rand(-0.02, 0.02),
        width: s.width * 0.8,
        steps: 0,
        maxSteps: Math.round(s.maxSteps * rand(0.3, 0.6)),
        wait: rand(0.2, 0.8),
      });
    }

    const out = s.x < -40 || s.x > w + 40 || s.y < -40 || s.y > h + 40;
    const inContent = box && s.x > box.left && s.x < box.right;
    const dies = out || s.steps >= s.maxSteps || (inContent && Math.random() < 0.12);
    if (dies && !out && Math.random() < 0.5) {
      // a small bud at the tip
      pctx.fillStyle = `rgba(${ink},${lineAlpha * 1.3})`;
      pctx.beginPath();
      pctx.arc(s.x, s.y, rand(1, 1.7), 0, Math.PI * 2);
      pctx.fill();
    }
    return !dies;
  }

  /** Draw a flower to `target`, revealed from the stem up to share `p`. */
  function drawFlower(target: CanvasRenderingContext2D, f: Flower, p: number) {
    if (!sprite) return;
    const dh = f.height;
    const dw = (dh * IMG_W) / IMG_H;
    let src: HTMLCanvasElement = sprite;
    if (p < 1) {
      const tw = Math.ceil(dw);
      const th = Math.ceil(dh);
      if (tmp.width !== tw || tmp.height !== th) {
        tmp.width = tw;
        tmp.height = th;
      } else {
        tctx.clearRect(0, 0, tw, th);
      }
      tctx.globalCompositeOperation = "source-over";
      tctx.drawImage(sprite, 0, 0, tw, th);
      const reach = Math.max(1, p * th * 1.15);
      const soft = th * 0.16;
      const g = tctx.createLinearGradient(0, th, 0, th - reach);
      g.addColorStop(0, "#000");
      g.addColorStop(Math.max(0, 1 - soft / reach), "#000");
      g.addColorStop(1, "rgba(0,0,0,0)");
      tctx.globalCompositeOperation = "destination-in";
      tctx.fillStyle = g;
      tctx.fillRect(0, 0, tw, th);
      src = tmp;
    }
    target.save();
    target.translate(f.x, f.y);
    target.rotate(f.angle);
    target.scale(f.mirror ? -1 : 1, 1);
    target.globalAlpha = flowerAlpha;
    target.filter = "blur(0.5px)";
    target.drawImage(src, -STEM_X * dw, -dh, dw, dh);
    target.restore();
  }

  function sizePaper(w: number, h: number) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    paper.width = Math.round(w * dpr);
    paper.height = Math.round(h * dpr);
    pctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  /** Finish everything at once (reduced motion). */
  function settleNow() {
    for (const f of flowers) {
      drawFlower(pctx, f, 1);
      f.done = true;
    }
    for (const f of flowers) shootFrom(f);
    let guard = 0;
    while (shoots.length && guard++ < 2000) {
      const next: Shoot[] = [];
      for (let k = 0; k < shoots.length; k++) if (step(shoots[k])) next.push(shoots[k]);
      shoots = next;
    }
    shoots = [];
    dirty = true;
    paint([]);
  }

  function paint(active: { f: Flower; p: number }[]) {
    const { w, h } = size();
    ctx.clearRect(0, 0, w, h);
    ctx.globalAlpha = shown;
    ctx.drawImage(paper, 0, 0, w, h);
    for (const a of active) drawFlower(ctx, a.f, a.p);
    ctx.globalAlpha = 1;
  }

  // Tint the engraving once to the theme's ink.
  const img = new Image();
  img.onload = () => {
    const c = document.createElement("canvas");
    c.width = IMG_W;
    c.height = IMG_H;
    const g = c.getContext("2d")!;
    g.drawImage(img, 0, 0, IMG_W, IMG_H);
    g.globalCompositeOperation = "source-in";
    g.fillStyle = `rgb(${ink})`;
    g.fillRect(0, 0, IMG_W, IMG_H);
    sprite = c;
    if (settleWhenReady) settleNow();
  };
  img.src = SRC;

  return {
    resize(w, h) {
      // Phones resize the height as the address bar moves: keep what has
      // grown unless the layout really changed.
      const changed = w !== shownW || Math.abs(h - shownH) > 160;
      if (changed) {
        shownW = w;
        shownH = h;
        sizePaper(w, h);
        layout();
        if (settleWhenReady && sprite) settleNow();
      } else {
        dirty = true;
        paint([]);
      }
    },

    settle() {
      settleWhenReady = true;
      if (sprite) settleNow();
    },

    frame(dt, t) {
      // Ease towards this page's level, so moving between pages cross-fades.
      const gap = live.intensity - shown;
      if (Math.abs(gap) > 0.002) {
        shown += gap * Math.min(1, dt * 2);
        dirty = true;
      } else if (gap !== 0) {
        shown = live.intensity;
        dirty = true;
      }

      // Flowers
      const active: { f: Flower; p: number }[] = [];
      if (sprite) {
        for (const f of flowers) {
          if (f.done || t < f.start) continue;
          if (!f.sprouted) {
            f.sprouted = true;
            shootFrom(f);
          }
          const p = ease(Math.min(1, (t - f.start) / f.dur));
          if (p >= 1) {
            drawFlower(pctx, f, 1);
            f.done = true;
            dirty = true;
          } else {
            active.push({ f, p });
          }
        }
      }

      // Shoots
      // Index loop: forks pushed by step() join this same pass.
      const next: Shoot[] = [];
      for (let i = 0; i < shoots.length; i++) {
        const s = shoots[i];
        s.wait -= dt;
        let alive = true;
        while (alive && s.wait <= 0) {
          alive = step(s);
          s.wait += s.every;
          dirty = true;
        }
        if (alive) next.push(s);
      }
      shoots = next;

      if (dirty || active.length) {
        paint(active);
        dirty = false;
      }
    },
  };
}

export default function BotanicalField({ intensity }: { intensity: number }) {
  const ref = useCanvasLoop(botanical, intensity);
  return <canvas ref={ref} className="absolute inset-0" />;
}
