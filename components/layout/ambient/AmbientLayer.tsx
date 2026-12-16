"use client";

import { usePathname } from "next/navigation";
import Veil from "./Veil";

// The veil runs on every page: full strength behind the home hero, and a
// faint trace behind the other pages' headers.
const SUBPAGE_INTENSITY = 0.6;

export default function AmbientLayer() {
  const isHome = usePathname() === "/";
  return <Veil intensity={isHome ? 1 : SUBPAGE_INTENSITY} />;
}
