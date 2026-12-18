"use client";

import { useCanvasLoop, type Live, type Palette, type Scene } from "./useCanvasLoop";

/**
 * Four engraved anemones in the margins (one on the right edge, a pair in the
 * bottom-right corner, one in the bottom-left), very faint. On each page they
 * grow once, staggered, from the stem up through a soft edge
 * (public/images/botanical/anemone.webp, tinted to the theme's ink). Then each
 * puts out one sprig from its real stem, drawn in the engraving's hand and
 * ending in a closed bud, and the corner rests.
 *
 * Finished strokes are kept on an offscreen "paper" so each frame only draws
 * what is still growing. Under reduced motion the finished state is drawn at
 * once.
 */

const SRC = "/images/botanical/anemone.webp";
/** Sprigs each flower grows after blooming: one bud, then the corner rests. */
const SPRIGS_PER_FLOWER = 1;

/** The engraving is fetched once per visit and shared by every page. */
let engraving: Promise<HTMLImageElement> | null = null;
function loadEngraving() {
  engraving ??= new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.src = SRC;
  });
  return engraving;
}
/**
 * The engraved stem's centre line, measured from the picture as
 * [row, column] in image px, bottom to top: it bows right in the middle.
 */
const STEM_KNOTS: [number, number][] = [
  [646, 216],
  [600, 220],
  [560, 237],
  [500, 249],
  [450, 244],
  [400, 238],
  [350, 232],
  [320, 228],
];
function stemColumn(row: number) {
  for (let k = 1; k < STEM_KNOTS.length; k++) {
    const [y0, x0] = STEM_KNOTS[k - 1];
    const [y1, x1] = STEM_KNOTS[k];
    if (row <= y0 && row >= y1) return x0 + ((row - y0) / (y1 - y0)) * (x1 - x0);
  }
  return STEM_KNOTS[STEM_KNOTS.length - 1][1];
}

/** Tinted sprites by ink colour (one per theme). */
const spriteCache = new Map<string, HTMLCanvasElement>();
const IMG_W = 468;
const IMG_H = 646;
/** Where the stem leaves the bottom of the image, as a share of its width. */
const STEM_X = 0.46;

const rand = (a: number, b: number) => a + Math.random() * (b - a);
// Ease-out: the flower shows up right away, then settles slowly.
const ease = (p: number) => 1 - Math.pow(1 - p, 3);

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
  /** Sprigs grown from the stem since the flower finished, and when the next is due. */
  sprigs: number;
  nextSprig: number;
};


/** A bud on a stalk from a flower's stem: quadratic curve x0→x2 via x1. */
type Sprig = {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  bud: number; // bud length in px
  width: number;
  t: number;
  dur: number;
};

function botanical(
  ctx: CanvasRenderingContext2D,
  pal: Palette,
  size: () => { w: number; h: number },
  live: Live,
): Scene {
  const ink = pal.dark ? "214,186,192" : "86,52,60";
  const flowerAlpha = pal.dark ? 0.15 : 0.18;

  const paper = document.createElement("canvas");
  const pctx = paper.getContext("2d")!;
  let sprite: HTMLCanvasElement | null = null;
  const tmp = document.createElement("canvas");
  const tctx = tmp.getContext("2d")!;
  // Growing sprigs are stroked here without a filter, then blurred onto the
  // target in one draw. A filter on every stroke (~30 per sprig) made the
  // browser blur a full-screen layer each time and dropped frames for the
  // seconds the sprigs grew, which read as the page catching on scroll.
  const scratch = document.createElement("canvas");
  const sctx = scratch.getContext("2d")!;

  let flowers: Flower[] = [];
  let sprigs: Sprig[] = [];
  let shownW = 0;
  let shownH = 0;
  let dirty = true;
  /** Page level as currently painted (eased towards live.intensity). */
  let shown = live.intensity;
  let settleWhenReady = false;



  /**
   * Four fixed spots, asymmetric and kept to the right and lower left: one on
   * the right edge, a pair rising in the bottom-right corner and one in the
   * bottom-left corner. Positions are base points of the stems (as shares of
   * the viewport), heights are shares of its height. Phones keep the two
   * bottom corners only, smaller.
   */
  const SPOTS = [
    { x: 1, dx: -62, y: 0.56, height: 0.27, angle: -0.08, mirror: false, start: 0 },
    { x: 1, dx: -118, y: 0.82, height: 0.27, angle: 0.06, mirror: true, start: 0.35 },
    { x: 1, dx: -150, y: 1, dy: 10, height: 0.3, angle: -0.12, mirror: false, start: 0.7 },
    // clear of the social dock in the bottom-left corner
    { x: 0, dx: 64, y: 1, dy: 10, height: 0.24, angle: 0.18, mirror: true, start: 1.05 },
  ];

  function layout() {
    const { w, h } = size();
    const small = w < 640;
    // Between phone and wide desktop the margins are narrow: shrink to fit.
    const fit = small ? 0.66 : w < 1100 ? 0.8 : 1;
    const spots = small ? [SPOTS[2], SPOTS[3]] : SPOTS;
    // Whichever spots are kept, the first one starts at once.
    const first = Math.min(...spots.map((p) => p.start));
    flowers = spots.map((p) => ({
      x: p.x * w + p.dx * fit,
      y: p.y * h + (p.dy ?? 0),
      angle: p.angle,
      height: p.height * h * fit,
      mirror: p.mirror,
      start: p.start - first,
      dur: 3.5,
      done: false,
      sprigs: 0,
      nextSprig: 0,
    }));
    sprigs = [];
    pctx.clearRect(0, 0, paper.width, paper.height);
    dirty = true;
  }

  /**
   * A sprig from a finished flower's stem, drawn in the engraving's own hand:
   * a smooth stalk curving out and up (like the leaves do) that ends in a
   * closed, hatched bud. Same ink, opacity and softness as the flower.
   */
  function sprigFrom(f: Flower) {
    const v = rand(0.22, 0.48); // share of the height, from the base up
    const ux = Math.sin(f.angle);
    const uy = -Math.cos(f.angle);
    const side = Math.random() < 0.5 ? -1 : 1;
    const nx = -uy * side;
    const ny = ux * side;
    const len = f.height * rand(0.13, 0.2);
    // Where the engraved stem actually is at that height (it curves a little)
    const dh = f.height;
    const dw = (dh * IMG_W) / IMG_H;
    const row = Math.round(IMG_H * (1 - v));
    const sx = stemColumn(row);
    const lx = (sx / IMG_W - STEM_X) * dw * (f.mirror ? -1 : 1);
    const ly = -v * dh;
    const x0 = f.x + lx * Math.cos(f.angle) - ly * Math.sin(f.angle);
    const y0 = f.y + lx * Math.sin(f.angle) + ly * Math.cos(f.angle);
    sprigs.push({
      x0,
      y0,
      x1: x0 + nx * len * 0.55 + ux * len * 0.15,
      y1: y0 + ny * len * 0.55 + uy * len * 0.15,
      x2: x0 + nx * len * 0.7 + ux * len * 0.75,
      y2: y0 + ny * len * 0.7 + uy * len * 0.75,
      bud: f.height * rand(0.06, 0.08),
      width: Math.max(0.8, f.height * 0.0045),
      t: 0,
      dur: rand(3.5, 5),
    });
  }

  /** Point and tangent on the stalk at share `u`. */
  function onStalk(s: Sprig, u: number) {
    const a = 1 - u;
    return {
      x: a * a * s.x0 + 2 * a * u * s.x1 + u * u * s.x2,
      y: a * a * s.y0 + 2 * a * u * s.y1 + u * u * s.y2,
      dir: Math.atan2(
        2 * a * (s.y1 - s.y0) + 2 * u * (s.y2 - s.y1),
        2 * a * (s.x1 - s.x0) + 2 * u * (s.x2 - s.x1),
      ),
    };
  }

  /** Stroke a sprig at growth share `p` (stalk first, then the bud swells), unfiltered. */
  function strokeSprig(target: CanvasRenderingContext2D, s: Sprig, p: number) {
    const reach = Math.min(1, p / 0.7);
    target.save();
    target.strokeStyle = `rgb(${ink})`;
    target.lineCap = "round";
    target.lineJoin = "round";

    // Stalk, tapering a little towards the bud
    const n = 24;
    let prev = onStalk(s, 0);
    for (let k = 1; k <= n * reach; k++) {
      const q = onStalk(s, k / n);
      target.lineWidth = s.width * (1 - (k / n) * 0.35);
      target.beginPath();
      target.moveTo(prev.x, prev.y);
      target.lineTo(q.x, q.y);
      target.stroke();
      prev = q;
    }

    if (p > 0.6) {
      const k = ease(Math.min(1, (p - 0.6) / 0.4));
      const tip = onStalk(s, 1);
      engravedBud(target, tip.x, tip.y, tip.dir, s.bud * (0.35 + 0.65 * k));
    }
    target.restore();
  }

  /** Draw sprigs to `target` with the flowers' ink, opacity and softness, in one filtered draw. */
  function drawSprigs(target: CanvasRenderingContext2D, list: { s: Sprig; p: number }[]) {
    if (!list.length) return;
    const { w, h } = size();
    sctx.save();
    sctx.setTransform(1, 0, 0, 1, 0, 0);
    sctx.clearRect(0, 0, scratch.width, scratch.height);
    sctx.restore();
    for (const { s, p } of list) strokeSprig(sctx, s, p);
    target.save();
    target.globalAlpha *= flowerAlpha;
    target.filter = "blur(0.5px)";
    target.drawImage(scratch, 0, 0, w, h);
    target.restore();
  }

  /** A closed bud in outline with fine hatching and two sepals, along `dir`. */
  function engravedBud(g: CanvasRenderingContext2D, x: number, y: number, dir: number, len: number) {
    const wid = len * 0.36;
    const lw = Math.max(0.45, len * 0.05);
    g.save();
    g.translate(x, y);
    g.rotate(dir);
    // body
    g.lineWidth = lw * 1.3;
    g.beginPath();
    g.moveTo(0, 0);
    g.bezierCurveTo(len * 0.15, -wid * 1.25, len * 0.8, -wid * 0.75, len, 0);
    g.bezierCurveTo(len * 0.8, wid * 0.75, len * 0.15, wid * 1.25, 0, 0);
    g.stroke();
    // hatching: fine lines following the form from the base towards the tip
    g.lineWidth = lw * 0.7;
    for (const o of [-0.55, -0.2, 0.2, 0.55]) {
      g.beginPath();
      g.moveTo(len * 0.12, o * wid * 0.5);
      g.quadraticCurveTo(len * 0.45, o * wid * 1.05, len * (0.78 - Math.abs(o) * 0.25), o * wid * 0.35);
      g.stroke();
    }
    // sepals cupping the base
    g.lineWidth = lw;
    for (const sgn of [-1, 1]) {
      g.beginPath();
      g.moveTo(-len * 0.04, 0);
      g.quadraticCurveTo(len * 0.12, sgn * wid * 1.25, len * 0.42, sgn * wid * 0.62);
      g.quadraticCurveTo(len * 0.18, sgn * wid * 0.55, -len * 0.04, 0);
      g.stroke();
    }
    g.restore();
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
    // Multiply, not replace: on the screen canvas globalAlpha already holds
    // the page level, so a growing flower is drawn as faint as it will stay.
    target.globalAlpha *= flowerAlpha;
    target.filter = "blur(0.5px)";
    target.drawImage(src, -STEM_X * dw, -dh, dw, dh);
    target.restore();
  }

  function sizePaper(w: number, h: number) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    paper.width = Math.round(w * dpr);
    paper.height = Math.round(h * dpr);
    pctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    scratch.width = paper.width;
    scratch.height = paper.height;
    sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  /** Finish everything at once (reduced motion). */
  function settleNow() {
    for (const f of flowers) {
      drawFlower(pctx, f, 1);
      f.done = true;
    }
    // The rest state: each flower with its sprigs already budded.
    for (const f of flowers) {
      f.sprigs = SPRIGS_PER_FLOWER;
      for (let k = 0; k < SPRIGS_PER_FLOWER; k++) sprigFrom(f);
    }
    drawSprigs(pctx, sprigs.map((s) => ({ s, p: 1 })));
    sprigs = [];
    dirty = true;
    paint([]);
  }

  function paint(active: { f: Flower; p: number }[]) {
    const { w, h } = size();
    ctx.clearRect(0, 0, w, h);
    ctx.globalAlpha = shown;
    ctx.drawImage(paper, 0, 0, w, h);
    for (const a of active) drawFlower(ctx, a.f, a.p);
    drawSprigs(ctx, sprigs.map((s) => ({ s, p: ease(Math.min(1, s.t / s.dur)) })));
    ctx.globalAlpha = 1;
  }

  // Tint the engraving once per theme ink. Cached across pages, so a new
  // page's flowers start growing on the very first frame.
  const cached = spriteCache.get(ink);
  if (cached) {
    sprite = cached;
  } else {
    loadEngraving().then((img) => {
      const c = document.createElement("canvas");
      c.width = IMG_W;
      c.height = IMG_H;
      const g = c.getContext("2d")!;
      g.drawImage(img, 0, 0, IMG_W, IMG_H);
      g.globalCompositeOperation = "source-in";
      g.fillStyle = `rgb(${ink})`;
      g.fillRect(0, 0, IMG_W, IMG_H);
      spriteCache.set(ink, c);
      sprite = c;
      if (settleWhenReady) settleNow();
    });
  }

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
          if (f.done) {
            // After the bloom: a single budding sprig, then rest.
            if (f.sprigs < SPRIGS_PER_FLOWER && t >= f.nextSprig) {
              sprigFrom(f);
              f.sprigs++;
              f.nextSprig = t + rand(5, 10);
            }
            continue;
          }
          if (t < f.start) continue;
          const p = ease(Math.min(1, (t - f.start) / f.dur));
          if (p >= 1) {
            drawFlower(pctx, f, 1);
            f.done = true;
            f.nextSprig = t + rand(1.5, 3.5);
            dirty = true;
          } else {
            active.push({ f, p });
          }
        }
      }

      // Sprigs: grow on screen, then settle onto the paper
      if (sprigs.length) {
        const growing: Sprig[] = [];
        const grown: { s: Sprig; p: number }[] = [];
        for (const sp of sprigs) {
          sp.t += dt;
          if (sp.t >= sp.dur) grown.push({ s: sp, p: 1 });
          else growing.push(sp);
        }
        drawSprigs(pctx, grown);
        sprigs = growing;
        dirty = true;
      }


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
