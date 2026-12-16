import Brand from "./Brand";
import SideNav from "./SideNav";
import { ThemeToggle } from "../ui/ThemeToggle";
import { CONTENT_WIDTH } from "../ui/SectionContainer";

/**
 * Editorial masthead: logo and links sit directly on the page, above a
 * hairline rule, like the top of a magazine page. It is part of the page and
 * scrolls away with it (no floating bar, no glass, no shadow).
 */
export default function TopBar() {
  return (
    <header className="absolute left-0 right-0 top-6 z-50 sm:top-8">
      <div className={`${CONTENT_WIDTH} flex items-center justify-between gap-4`}>
        <Brand />

        <div className="flex min-w-0 items-center gap-2 sm:gap-4">
          <SideNav />
          {/* Theme toggle — on mobile only, where the side rail is hidden */}
          <div className="md:hidden">
            <ThemeToggle />
          </div>
        </div>
      </div>

      <div className={CONTENT_WIDTH}>
        <div className="mt-4 h-px bg-foreground/10" />
      </div>
    </header>
  );
}
