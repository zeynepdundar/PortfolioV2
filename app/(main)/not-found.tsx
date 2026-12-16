import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageSection } from "@/components/ui/PageSection";
import { SectionContainer } from "@/components/ui/SectionContainer";

export const metadata = { title: "Page not found · Zeynep Dündar" };

const pages = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/** Inside the main layout, so it keeps the masthead, the flowers and the footer. */
export default function NotFound() {
  return (
    <PageSection id="not-found">
      <SectionContainer>
        <div className="w-full max-w-3xl">
          <p className="text-meta">404 · Page not found</p>

          {/* Same voice as the hero and Contact: sans heading, serif italic emphasis */}
          <h1 className="mt-6 text-[clamp(2.25rem,4vw,4rem)] font-medium leading-[1.12] tracking-[-0.035em] text-foreground">
            Nothing has{" "}
            <span className="whitespace-nowrap font-[family-name:var(--font-serif)] font-normal italic">grown here yet.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-body-lg text-foreground/80">
            The link may be old, or the address mistyped. One of these should
            get you where you were going.
          </p>

          <ul className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 text-body text-foreground/75">
            {pages.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group inline-flex items-center gap-1 font-medium transition-colors duration-300 hover:text-accent"
                >
                  {label}
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 opacity-60 transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </SectionContainer>
    </PageSection>
  );
}
