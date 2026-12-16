import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

/**
 * The site's link-preview image (LinkedIn, WhatsApp, Slack …), 1200×630:
 * the hero line on paper with the anemone engraving. Built once at build
 * time. Case studies use their own images instead.
 */
export const dynamic = "force-static";

const PAPER = "#f6f1ea";
const INK = "#1f1f1f";
const ACCENT = "#884957";

/** Instrument Serif as TrueType: the image renderer can't read woff2. */
async function instrumentSerif(italic: boolean) {
  const css = await fetch(
    `https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@${italic ? 1 : 0}`,
  ).then((r) => r.text());
  const url = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/)?.[1];
  if (!url) throw new Error("Instrument Serif: no TrueType file in the Google Fonts CSS");
  return fetch(url).then((r) => r.arrayBuffer());
}

export async function GET() {
  const [regular, italic, flower] = await Promise.all([
    instrumentSerif(false),
    instrumentSerif(true),
    readFile(path.join(process.cwd(), "public/images/botanical/anemone.png")),
  ]);
  const flowerSrc = `data:image/png;base64,${flower.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: PAPER,
          color: INK,
          fontFamily: "Instrument Serif",
          position: "relative",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- drawn by the image renderer, not a page */}
        <img
          src={flowerSrc}
          alt=""
          width={390}
          height={538}
          style={{ position: "absolute", right: 70, bottom: -20, opacity: 0.5 }}
        />
        <div style={{ display: "flex", flexDirection: "column", padding: "84px 90px", width: 800 }}>
          <div style={{ fontSize: 26, letterSpacing: 4, color: "#6b6b6b" }}>
            ZEYNEP DÜNDAR · SOFTWARE ENGINEER
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 46, fontSize: 96, lineHeight: 1.02 }}>
            <span>Building software</span>
            <span style={{ display: "flex", flexDirection: "column", alignSelf: "flex-start" }}>
              <span style={{ fontStyle: "italic" }}>people use</span>
              <span style={{ height: 3, marginTop: 2, background: ACCENT, opacity: 0.8, transform: "rotate(-0.6deg)" }} />
            </span>
            <span>every day.</span>
          </div>
          <div style={{ marginTop: "auto", fontSize: 30, color: "#55504b" }}>
            Frontend & full-stack · zeynepdundar.me
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Instrument Serif", data: regular, style: "normal", weight: 400 },
        { name: "Instrument Serif", data: italic, style: "italic", weight: 400 },
      ],
    },
  );
}
