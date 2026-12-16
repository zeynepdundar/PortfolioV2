"use client";

import { Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => { ready: Promise<void> };
};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Standard next-themes mount guard to avoid hydration mismatch.
    // eslint-disable-next-line
    setMounted(true);
  }, []);

  if (!mounted || !resolvedTheme) {
    return (
      <button
        aria-hidden
        tabIndex={-1}
        className="relative rounded-md p-2.5 text-foreground/70 opacity-0 pointer-events-none"
      >
        <span className="block h-[18px] w-[18px]" />
      </button>
    );
  }

  const isDark = resolvedTheme === "dark";

  const handleToggle = async () => {
    const next = isDark ? "light" : "dark";
    const doc = document as ViewTransitionDocument;
    const btn = buttonRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Fallback: no View Transitions support or reduced motion.
    if (!doc.startViewTransition || !btn || reduce) {
      setTheme(next);
      return;
    }

    // Circle origin = centre of the toggle button.
    const rect = btn.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = doc.startViewTransition(() => {
      flushSync(() => setTheme(next));
    });

    try {
      await transition.ready;
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 650,
          easing: "cubic-bezier(0.4, 0, 0.2, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    } catch {
      // Animation is non-critical; theme has already switched.
    }
  };

  return (
    <button
      ref={buttonRef}
      onClick={handleToggle}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className="relative rounded-md p-2.5 text-foreground/70 transition-colors duration-300 hover:text-accent"
    >
      {isDark ? <Sun className="h-[18px] w-[18px]" strokeWidth={1.75} /> : <Moon className="h-[18px] w-[18px]" strokeWidth={1.75} />}
    </button>
  );
}
