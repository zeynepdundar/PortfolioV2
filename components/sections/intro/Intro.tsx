import { PageSection } from "../../ui/PageSection";
import { SectionContainer } from "../../ui/SectionContainer";
import { Caveat } from "next/font/google";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "../../ui/Button";
import { PencilLine } from "../../ui/PencilLine";
import ProfileFrame from "./ProfileFrame";

const handwriting = Caveat({ subsets: ["latin"], weight: ["400"] });

export default function Intro() {
  return (
    <PageSection id="home" top="pt-33 sm:pt-[142px]">
      {/* About 15% less space under the masthead than other pages, so the hero opens sooner */}
      <SectionContainer>
        {/* Mobile order: heading → photo → copy & actions. Desktop: text left, photo right. */}
        <div className="grid items-center gap-10 py-6 sm:py-8 lg:grid-cols-[1.1fr_1fr] lg:gap-x-16 lg:gap-y-0 lg:py-10">
          <div className="order-1 text-left lg:col-start-1 lg:row-start-1 lg:self-end">
            <p className="text-meta">
              Zeynep Dündar · Software Engineer
            </p>

            <h1 className="mt-6 text-[clamp(2.25rem,4vw,4rem)] font-medium leading-[1.12] tracking-[-0.035em] text-foreground">              Building software
              <br />
              <span className="relative isolate inline-block font-[family-name:var(--font-perfectly-nineties)] font-normal italic">
                people use
                {/* Pencil underline: the site's signature mark (also under the active nav link) */}
                <PencilLine
                  filterId="intro-pencil"
                  className="absolute -bottom-[0.2em] -left-[0.02em] -z-10 h-[0.36em] w-[calc(100%+0.04em)] origin-left -rotate-[1deg]"
                />
              </span>
              <br />
              every day.
            </h1>
          </div>

          <div className="order-3 text-left lg:order-none lg:col-start-1 lg:row-start-2 lg:self-start">
            <p className="text-body-lg max-w-lg text-foreground/80 lg:mt-8">
              From complex enterprise systems to independently shipped web and
              mobile products, I bring ideas from architecture to launch.
            </p>

            <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
              <Button href="/projects" className="w-full sm:w-auto">
                View work
                <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" strokeWidth={1.75} />
              </Button>

              {/* Secondary action as an editorial text link (same style as "View my resume") */}
              <Link
                href="/contact"
                className="group inline-flex items-center gap-1.5 self-start border-b border-accent pb-1 text-sm font-medium text-foreground transition-colors duration-300 hover:text-accent sm:self-auto"
              >
                Get in touch
                <ArrowRight aria-hidden className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" strokeWidth={1.75} />
              </Link>
            </div>

            <div className="mt-10 flex flex-col gap-2 border-t border-foreground/10 pt-5 sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-3 sm:gap-y-1">
              <span className="text-meta">
                Experience
              </span>
              <span className="text-body text-foreground">
                OraxAI · LINGA · Accenture · Renault Group
              </span>
            </div>
          </div>

          <div className="relative isolate order-2 w-full max-w-[216px] justify-self-center lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-[260px]">
            <ProfileFrame />

            {/* Mobile: small handwritten caption under the photo (side note shows from sm up) */}
            <p
              className={`${handwriting.className} absolute -bottom-8 right-0 whitespace-nowrap text-lg text-foreground/70 sm:hidden`}
            >
              Hi, I&apos;m Zeynep
            </p>

            {/* Faint hand-drawn arc from the photo up to the "Hi, I'm Zeynep" note (sm+) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 60 64"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="pointer-events-none absolute left-[calc(100%-6px)] top-[47%] z-10 hidden h-16 w-[3.75rem] text-foreground/35 sm:block"
            >
              <path d="M3 58 C 22 64, 48 52, 44 12" />
              <path d="M38.5 18.5 L44 11.5 L49 19" />
            </svg>

            <div
              className={`${handwriting.className} pointer-events-none absolute left-[calc(100%+14px)] top-[24%] hidden -rotate-[10deg] whitespace-nowrap text-[1.35rem] leading-[1.15] text-foreground/75 sm:block`}
            >
              <span className="block">Hi,</span>
              <span className="block pl-1">I&apos;m Zeynep</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 100 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.9"
                strokeLinecap="round"
                className="ml-1 mt-1 h-2.5 w-24 opacity-30"
              >
                <path d="M2 8 C 30 4, 64 2, 98 3" />
              </svg>
            </div>
          </div>
        </div>
      </SectionContainer>
    </PageSection>
  );
}