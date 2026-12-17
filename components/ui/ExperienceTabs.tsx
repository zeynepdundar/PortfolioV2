"use client";

import { useState } from "react";
import Image from "next/image";
import { type Experience } from "@/data/experiences";

type Props = {
  experiences: Experience[];
};

/** Highlights if given, otherwise the description split into sentences. */
function getHighlights(exp: Experience) {
  if (exp.highlights?.length) return exp.highlights;
  return exp.description
    .split(/(?<=\.)\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/**
 * Figures wrapped in **…** in the data (10+ core screens, 19+ markets) are set a
 * step darker and in medium weight: enough to catch the eye when scanning,
 * without bolding the line.
 */
function Emphasis({ text }: { text: string }) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap font-medium text-foreground">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

const formatPeriod = (period: string) => period.replace(/\s*[–-]\s*/, " — ");

/** Dates read as a quiet label, set apart from the role: small caps, even figures. */
const PERIOD = "text-label uppercase tracking-[0.12em] tabular-nums text-foreground/60";

export function ExperienceTabs({ experiences }: Props) {
  const mainRoles = experiences.filter((exp) => !exp.early);
  const earlyRoles = experiences.filter((exp) => exp.early);
  const tabs = [...mainRoles.map((exp) => exp.company), ...(earlyRoles.length ? ["Early roles"] : [])];

  const [activeIndex, setActiveIndex] = useState(0);
  const active = mainRoles[activeIndex];

  return (
    <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-[220px_1fr] md:gap-10 lg:gap-14">
      {/* LEFT — Label + tabs */}
      <div className="min-w-0">
        <div className="flex items-center gap-4">
          <span className="text-label font-medium text-foreground/70">Experience</span>
          <span aria-hidden="true" className="h-px flex-1 bg-foreground/10" />
        </div>

        <div
          role="tablist"
          aria-label="Work experience"
          className="no-scrollbar mt-5 flex gap-6 overflow-x-auto md:mt-4 md:flex-col md:gap-0"
        >
          {tabs.map((tab, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(index)}
                className={`group min-h-11 shrink-0 whitespace-nowrap py-2 text-left text-body transition-colors duration-300 md:whitespace-normal
                  ${isActive ? "font-medium text-foreground" : "text-foreground/60 hover:text-accent"}`}
              >
                {/* Active mark, quieter than the pencil stroke (kept for page-level
                    marks: the nav, the hero, the email). Desktop: a short accent
                    rule before the name, like a table of contents. Mobile, where
                    the tabs run in a row: a thin rule under the name. */}
                <span className="relative inline-flex items-center">
                  <span
                    aria-hidden="true"
                    className={`hidden h-[1.5px] bg-accent transition-all duration-300 ease-out md:block ${
                      isActive ? "mr-2.5 w-4" : "mr-0 w-0"
                    }`}
                  />
                  {tab}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-1 h-[1.5px] origin-left bg-accent transition-transform duration-300 ease-out md:hidden ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* RIGHT — Content */}
      <div
        key={tabs[activeIndex]}
        role="tabpanel"
        className="animate-in fade-in min-w-0 duration-300 md:min-h-[360px] md:pt-2"
      >
        {active ? <RolePanel exp={active} /> : <EarlyRolesPanel roles={earlyRoles} />}
      </div>
    </div>
  );
}

function RolePanel({ exp }: { exp: Experience }) {
  const isCurrent = /present/i.test(exp.period);
  const period = formatPeriod(exp.period);

  return (
    <>
      {/* Header */}
      <div className="flex items-center gap-4 sm:gap-5">
        <a
          href={exp.companyUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${exp.company} website`}
          className="group shrink-0"
        >
          <div className="relative flex size-16 items-center justify-center overflow-hidden rounded-2xl border border-foreground/10 bg-background transition-transform duration-300 group-hover:scale-105 sm:size-[72px]">
            <Image
              src={exp.logo}
              alt={exp.company}
              fill
              className="object-contain p-3.5"
              sizes="72px"
            />
          </div>
        </a>

        <div className="min-w-0">
          <h3
            className="text-name font-medium text-foreground"
          >
            {exp.company}
          </h3>
          <p className="mt-0.5 text-body text-accent">{exp.role}</p>
          <p className={`mt-1.5 ${PERIOD}`}>
            {period}
            {isCurrent && <span className="text-accent"> · Current role</span>}
          </p>
        </div>
      </div>

      {/* Highlights */}
      <ul className="mt-8 max-w-2xl space-y-3 text-body text-foreground/80">
        {getHighlights(exp).map((item) => (
          <li key={item} className="flex gap-4">
            <span aria-hidden="true" className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-accent" />
            <span>
              <Emphasis text={item} />
            </span>
          </li>
        ))}
      </ul>

      {/* Project link */}
      {exp.link?.href && (
        <div className="mt-5">
          <a
            href={exp.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link group"
          >
            <span>{exp.link.label}</span>
            <span className="text-foreground/60 transition-transform duration-300 group-hover:translate-x-0.5">
              ↗
            </span>
          </a>
        </div>
      )}

      {/* Stack — one quiet line under the role, a footnote rather than a section */}
      {exp.stack?.length ? (
        <p className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span className="text-label font-medium text-foreground/50">Stack</span>
          <span className="text-small text-foreground/70">{exp.stack.join(" · ")}</span>
        </p>
      ) : null}
    </>
  );
}

/** Several short roles in one panel, so none of them leaves a mostly empty tab. */
function EarlyRolesPanel({ roles }: { roles: Experience[] }) {
  return (
    <>
      <h3
        className="text-name font-medium text-foreground"
      >
        Early roles
      </h3>
      <p className="mt-1 text-small text-foreground/70">Part-time, alongside my studies</p>

      <ul className="mt-6 max-w-2xl space-y-6">
        {roles.map((exp) => (
          <li key={exp.company} className="flex items-start gap-4">
            <a
              href={exp.companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${exp.company} website`}
              className="relative mt-0.5 size-11 shrink-0 overflow-hidden rounded-xl border border-foreground/10 bg-background transition-transform duration-300 hover:scale-105"
            >
              <Image src={exp.logo} alt="" fill className="object-contain p-2" sizes="44px" />
            </a>
            <div className="min-w-0 flex-1">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <h4 className="text-body font-medium text-foreground">
                  {exp.company}
                  <span className="font-normal text-accent">
                    {" · "}
                    {exp.role.replace(/\s*\(part-time\)/i, "")}
                  </span>
                </h4>
                <p className={`mt-1 shrink-0 sm:mt-0 ${PERIOD}`}>{formatPeriod(exp.period)}</p>
              </div>
              <p className="mt-1 text-body text-foreground/80">
                <Emphasis text={exp.description} />
              </p>
              {exp.stack?.length ? (
                <p className="mt-1 text-small text-foreground/70">
                  {exp.stack.join(" · ")}
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
