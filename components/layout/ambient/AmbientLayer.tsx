"use client";

import { usePathname } from "next/navigation";
import Veil from "./Veil";
import BotanicalField from "./BotanicalField";

// The veil runs on every page: full strength behind the home hero, and a
// faint trace behind the other pages' headers.
const SUBPAGE_INTENSITY = 0.6;

// Flowers step back where the page's own pictures carry the character:
// relative to home (about 18% ink), Contact ~15%, About ~11%, Projects ~10%.
const FLOWER_LEVEL: Record<string, number> = {
  "/": 1,
  "/contact": 0.83,
  "/about": 0.6,
  "/projects": 0.55,
};
const FLOWER_DEFAULT = 0.5;

/** "/projects/qms" → "/projects", so detail pages follow their section. */
function section(path: string) {
  const first = path.split("/")[1];
  return first ? `/${first}` : "/";
}

export default function AmbientLayer() {
  const path = usePathname();
  const isHome = path === "/";
  const intensity = isHome ? 1 : SUBPAGE_INTENSITY;
  const flowers = FLOWER_LEVEL[section(path)] ?? FLOWER_DEFAULT;
  return (
    <>
      <Veil intensity={intensity} />
      {/* Keyed by page: each navigation clears the canvas and the flowers
          grow in again alongside the page's content. */}
      <BotanicalField key={path} intensity={flowers} />
    </>
  );
}
