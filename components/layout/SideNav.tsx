"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PencilLine } from "../ui/PencilLine";

const NAV_ITEMS = [
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function SideNav() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center gap-4 sm:gap-7">
      {NAV_ITEMS.map(({ label, href }) => {
        const isActive = pathname === href;

        return (
          <Link
            key={href}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={`relative py-1.5 text-small font-medium transition-colors duration-300 ${
              isActive ? "text-foreground" : "text-foreground/70 hover:text-accent"
            }`}
          >
            {label}
            {/* Active page: the same pencil mark as under "people use" in the hero */}
            {isActive && (
              <PencilLine
                filterId={`nav-pencil-${label.toLowerCase()}`}
                quick
                className="absolute -bottom-1 -left-[6%] h-2 w-[112%]"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
