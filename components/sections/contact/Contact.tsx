import { FileText, Github, Linkedin, Mail } from "lucide-react";
import { PageSection } from "../../ui/PageSection";
import { SectionHeader } from "../../ui/SectionHeader";
import { SectionContainer } from "../../ui/SectionContainer";

/** Same icons, size and hover as the side rail (UtilityRail). */
const links = [
  { href: "https://github.com/zeynepdundar", label: "GitHub", icon: Github },
  { href: "https://www.linkedin.com/in/zeynep-dundar/", label: "LinkedIn", icon: Linkedin },
  { href: "mailto:dundarzey@gmail.com", label: "Email", icon: Mail },
  { href: "/docs/cv.pdf", label: "Download CV", icon: FileText },
];

export default function Contact() {
  return (
    <PageSection id="contact">
      <SectionContainer>
        <div className="w-full">
          <SectionHeader
            title="Get In Touch"
            subtitle="Let&apos;s build something great together."
          />

          <div className="max-w-2xl space-y-4">
            <p className="text-body-lg text-foreground/80">
              I&apos;d love to hear from you. Write to me about a project, frontend architecture, or a good joke.
            </p>

            <p className="text-body-lg text-foreground/80">
              You can also ask me about motorcycles, help me practice Spanish,
              or just say hello <span className="not-italic">👋</span>
            </p>

            <div className="pt-8">
              <span className="text-meta">Stay in touch</span>

              {/* -ml-3 lines the first icon up with the text above */}
              <ul className="-ml-3 mt-3 flex items-center gap-1">
                {links.map(({ href, label, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                      aria-label={label}
                      className="group relative flex size-10 items-center justify-center rounded-lg text-foreground/80 transition hover:bg-foreground/5 hover:text-foreground"
                    >
                      <Icon className="h-4 w-4" />
                      <span className="pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 -translate-y-1 whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-[10px] font-medium text-background opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
                        {label}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </SectionContainer>
    </PageSection>
  );
}
