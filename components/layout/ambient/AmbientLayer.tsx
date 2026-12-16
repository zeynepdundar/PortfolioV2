"use client";

import { usePathname } from "next/navigation";
import Veil from "./Veil";
import BotanicalField from "./BotanicalField";

// The veil runs on every page: full strength behind the home hero, and a
// faint trace behind the other pages' headers.
const SUBPAGE_INTENSITY = 0.6;

export default function AmbientLayer() {
  const isHome = usePathname() === "/";
  const intensity = isHome ? 1 : SUBPAGE_INTENSITY;
  return (
    <>
      <Veil intensity={intensity} />
      <BotanicalField intensity={intensity} />
    </>
  );
}
