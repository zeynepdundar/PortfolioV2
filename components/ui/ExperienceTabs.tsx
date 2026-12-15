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

const formatPeriod = (period: string) => period.replace(/\s*[–-]\s*/, " — ");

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
          <span className="text-xs font-medium text-foreground/70">Experience</span>
          <span aria-hidden="true" className="h-px flex-1 bg-foreground/10" />
        </div>

        <div
          role="tablist"
          aria-label="Work experience"
          className="no-scrollbar mt-5 flex gap-1 overflow-x-auto md:mt-6 md:flex-col md:gap-0"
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
                className={`relative min-h-11 shrink-0 whitespace-nowrap rounded-md px-5 py-2 text-left text-body transition-colors duration-200 md:whitespace-normal
                  ${
                    isActive
                      ? "bg-accent/10 font-medium text-accent"
                      : "text-foreground/80 hover:bg-foreground/[0.03] hover:text-foreground"
                  }`}
              >
                {/* Active indicator (left on desktop, bottom on mobile) */}
                {isActive && (
                  <>
                    <span className="absolute inset-y-0 left-0 hidden w-[3px] rounded-l-md bg-accent md:block" />
                    <span className="absolute inset-x-0 bottom-0 h-[2px] bg-accent md:hidden" />
                  </>
                )}
                {tab}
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
          <div className="relative flex size-16 items-center justify-center overflow-hidden rounded-2xl border border-foreground/5 bg-background shadow-sm transition-transform duration-300 group-hover:scale-105 sm:size-[72px]">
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
            className="text-[1.6rem] leading-tight tracking-tight text-foreground"
            style={{ fontFamily: "var(--font-perfectly-nineties)" }}
          >
            {exp.company}
          </h3>
          <div className="mt-1 flex flex-col sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-2.5">
            <p className="text-body text-accent">{exp.role}</p>
            <span aria-hidden="true" className="hidden text-foreground/30 sm:inline">
              ·
            </span>
            <p className="text-sm text-foreground/70">
              {period}
              {isCurrent && <span className="text-accent"> · Current role</span>}
            </p>
          </div>
        </div>
      </div>

      {/* Highlights */}
      <ul className="mt-8 max-w-2xl space-y-3 text-body text-foreground/80">
        {getHighlights(exp).map((item) => (
          <li key={item} className="flex gap-4">
            <span aria-hidden="true" className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-accent" />
            <span>{item}</span>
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

      {/* Tech stack — plain text, no chips */}
      {exp.stack?.length ? (
        <div className="mt-8">
          <span className="text-xs font-medium text-foreground/70">Tech stack</span>
          <p className="mt-3 text-[13px] leading-6 text-foreground/70 sm:text-sm">
            {exp.stack.join(" · ")}
          </p>
        </div>
      ) : null}
    </>
  );
}

/** Several short roles in one panel, so none of them leaves a mostly empty tab. */
function EarlyRolesPanel({ roles }: { roles: Experience[] }) {
  return (
    <>
      <h3
        className="text-[1.6rem] leading-tight tracking-tight text-foreground"
        style={{ fontFamily: "var(--font-perfectly-nineties)" }}
      >
        Early roles
      </h3>
      <p className="mt-1 text-sm text-foreground/70">Part-time, alongside my studies</p>

      <ul className="mt-6 max-w-2xl space-y-6">
        {roles.map((exp) => (
          <li key={exp.company} className="flex items-start gap-4">
            <a
              href={exp.companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${exp.company} website`}
              className="relative mt-0.5 size-11 shrink-0 overflow-hidden rounded-xl border border-foreground/5 bg-background shadow-sm transition-transform duration-300 hover:scale-105"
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
                <p className="shrink-0 text-sm text-foreground/70">{formatPeriod(exp.period)}</p>
              </div>
              <p className="mt-1 text-body text-foreground/80">{exp.description}</p>
              {exp.stack?.length ? (
                <p className="mt-1 text-[13px] leading-6 text-foreground/70 sm:text-sm">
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
