import { ArrowUpRight } from "lucide-react";
import { PageSection } from "../../ui/PageSection";
import { SectionContainer } from "../../ui/SectionContainer";
import { PencilLine } from "../../ui/PencilLine";
import CopyEmail from "./CopyEmail";

const EMAIL = "dundarzey@gmail.com";

/** Same text links as the footer colophon. */
const links = [
  { href: "https://github.com/zeynepdundar", label: "GitHub" },
  { href: "https://www.linkedin.com/in/zeynep-dundar/", label: "LinkedIn" },
  { href: "/docs/cv.pdf", label: "Resume" },
];

export default function Contact() {
  return (
    <PageSection id="contact">
      <SectionContainer>
        <div className="w-full max-w-3xl">
          <p className="text-meta">Open to frontend &amp; full-stack roles</p>

          {/* Same voice as the hero: sans heading, serif italic for the emphasis */}
          <h1 className="mt-6 text-[clamp(2.25rem,4vw,4rem)] font-medium leading-[1.12] tracking-[-0.035em] text-foreground">
            I&apos;d love to{" "}
            <span className="whitespace-nowrap font-[family-name:var(--font-perfectly-nineties)] font-normal italic">hear from you.</span>
          </h1>

          <div className="mt-8 max-w-2xl space-y-4">
            <p className="text-body-lg text-foreground/80">
              Hiring for a frontend or full-stack role, or have a project in mind?
              Write&nbsp;to&nbsp;me. A good joke works too.
            </p>
            <p className="text-body-lg text-foreground/80">
              You can also ask me about motorcycles, help me practice Spanish,
              or just say hello.
            </p>
          </div>

          {/* The address itself is the page's main action */}
          <div className="mt-12 flex flex-wrap items-baseline gap-x-5 gap-y-2">
            <a
              href={`mailto:${EMAIL}`}
              className="relative isolate inline-block font-[family-name:var(--font-perfectly-nineties)] text-[clamp(1.5rem,2.6vw,2.25rem)] leading-tight text-foreground transition-colors duration-300 hover:text-accent"
            >
              {EMAIL}
              <PencilLine
                filterId="contact-pencil"
                className="absolute -bottom-[0.28em] -left-[0.02em] -z-10 h-[0.32em] w-[calc(100%+0.04em)] origin-left -rotate-[0.6deg]"
              />
            </a>
            <CopyEmail email={EMAIL} />
          </div>

          <div className="mt-16">
            <p className="text-meta">Stay in touch</p>
            <ul className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-body text-foreground/75">
              {links.map(({ href, label }, i) => (
                <li key={label} className="flex items-center gap-3">
                  {i > 0 && <span aria-hidden="true" className="text-foreground/30">·</span>}
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-0.5 font-medium transition-colors duration-300 hover:text-accent"
                  >
                    {label}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 opacity-60 transition-transform duration-300 group-hover:-translate-y-px group-hover:translate-x-px"
                      strokeWidth={1.75}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SectionContainer>
    </PageSection>
  );
}
