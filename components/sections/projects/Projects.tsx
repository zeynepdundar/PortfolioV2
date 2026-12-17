"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChartColumn,
  Component,
  FileText,
  Globe,
  Languages,
  Layers,
  MessagesSquare,
  RefreshCw,
  ScanBarcode,
  Users,
  type LucideIcon,
} from "lucide-react";
import { PageSection } from "@/components/ui/PageSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SectionContainer } from "@/components/ui/SectionContainer";
import {
  projects,
  type Project,
  type ProjectFeatureIcon,
  type ProjectMediaItem,
} from "@/data/projects";
import { ProjectLinkIcon } from "@/components/ui/ProjectLinkIcon";
import { ProjectGallery } from "@/components/ui/ProjectGallery";
import { Button } from "@/components/ui/Button";
import { Subsection } from "@/components/ui/Subsection";
import { LazyVideo } from "@/components/ui/LazyVideo";

/* ------------------------------------------------------------------ */
/* Media                                                              */
/* ------------------------------------------------------------------ */

function renderMedia(item: ProjectMediaItem, priority = false) {
  if (item.type === "video") {
    return (
      <LazyVideo src={item.src} className="h-full w-full object-cover object-top" />
    );
  }
  return (
    <Image
      src={item.src}
      alt={item.alt}
      fill
      priority={priority}
      sizes="(max-width: 1024px) 100vw, 620px"
      className="object-cover object-top"
    />
  );
}

/** Theme-aware inline marks for confidential / NDA work (no screenshot). */
const BRAND_MARKS: Record<string, React.ReactNode> = {
  mercedes: (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" className="h-full w-full" aria-hidden>
      <circle cx="50" cy="50" r="44" strokeWidth="4" />
      <g strokeWidth="5" strokeLinecap="round">
        <line x1="50" y1="50" x2="50" y2="8" />
        <line x1="50" y1="50" x2="13.6" y2="71" />
        <line x1="50" y1="50" x2="86.4" y2="71" />
      </g>
    </svg>
  ),
  oraxai: (
    <svg viewBox="0 0 100 100" fill="none" className="h-full w-full" aria-hidden>
      <circle cx="47" cy="53" r="30" stroke="currentColor" strokeWidth="8" />
      <circle cx="78" cy="26" r="9" style={{ fill: "var(--primary)" }} />
    </svg>
  ),
};

/** Desktop app screens layered as overlapping windows, cropped by the frame
 *  so each one is only partly visible. items[0] sits in front. */
const STACK_LAYERS = [
  // front
  "left-[5%] top-[34%] w-[80%] z-30 group-hover:-translate-y-1.5",
  // middle
  "left-[13%] top-[19%] w-[80%] z-20 group-hover:translate-x-2 group-hover:-translate-y-2.5",
  // back
  "left-[21%] top-[5%] w-[80%] z-10 group-hover:translate-x-4 group-hover:-translate-y-3.5",
];

function StackedScreens({
  items,
  priority = false,
}: {
  items: ProjectMediaItem[];
  priority?: boolean;
}) {
  return (
    <div className={`group aspect-[16/10] w-full ${MAT_INNER}`}>
      {items.map((item, i) => (
        <div
          key={item.src}
          className={`absolute overflow-hidden rounded-lg border border-black/[0.08] bg-white shadow-[0_18px_44px_-14px_rgba(15,23,42,0.45)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${STACK_LAYERS[i]}`}
        >
          <div className="flex items-center gap-1 border-b border-black/[0.06] bg-[#f6f8fb] px-2 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-black/15" />
            <span className="h-1.5 w-1.5 rounded-full bg-black/15" />
            <span className="h-1.5 w-1.5 rounded-full bg-black/15" />
          </div>
          <div className="relative aspect-[2000/1092] w-full">
            <Image
              src={item.src}
              alt={item.alt}
              fill
              priority={priority && i === 0}
              sizes="(max-width: 1024px) 85vw, 520px"
              className="object-cover object-left-top"
            />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Company app-icon marks used by the "showcase" visual. */
const SHOWCASE_MARKS: Record<string, React.ReactNode> = {
  // OraxAI — three stacked layers
  orax: (
    <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden>
      {/* white layers on the brand-blue tile; the stroke matches the tile to cut the gaps */}
      <g fill="#fff" stroke="#3F7FC0" strokeWidth="5" strokeLinejoin="round">
        <path d="M50 40 L92 61 L50 82 L8 61 Z" />
        <path d="M50 27 L92 48 L50 69 L8 48 Z" />
        <path d="M50 10 L92 31 L50 52 L8 31 Z" />
      </g>
    </svg>
  ),
};

/** Sketch-style hero: tilted product windows behind a large app-icon tile.
 *  The tile sits over the busiest part of the screens, so the visual reads as
 *  "real product" without exposing customer data. */
function ShowcaseVisual({
  items,
  mark,
  label,
  priority = false,
}: {
  items: ProjectMediaItem[];
  mark?: string;
  label: string;
  priority?: boolean;
}) {
  const [front, back] = items;
  const icon = mark ? SHOWCASE_MARKS[mark] : null;

  return (
    <div className="group relative aspect-[16/10] w-full">
      {/* back window */}
      {back && (
        <div className="absolute right-0 top-0 w-[74%] -rotate-[6deg] overflow-hidden rounded-xl border border-black/[0.06] bg-white shadow-[0_16px_36px_-18px_rgba(15,35,60,0.22)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-[4deg]">
          <WindowChrome />
          <div className="relative aspect-[2000/1092] w-full">
            <Image src={back.src} alt="" fill sizes="(max-width: 1024px) 70vw, 440px" className="origin-top-left scale-[1.08] object-cover object-left-top" />
          </div>
        </div>
      )}

      {/* front window */}
      {front && (
        <div className="absolute left-0 top-[34%] w-[66%] -rotate-[6deg] overflow-hidden rounded-xl border border-black/[0.06] bg-white shadow-[0_18px_40px_-20px_rgba(15,35,60,0.26)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-[7deg] group-hover:translate-y-1">
          <WindowChrome />
          <div className="relative aspect-[2000/1092] w-full">
            <Image src={front.src} alt="" fill priority={priority} sizes="(max-width: 1024px) 70vw, 480px" className="object-cover object-left-top" />
          </div>
        </div>
      )}

      {/* app-icon tile with the company mark */}
      <div className="absolute left-[56%] top-[47%] w-[22%] -translate-x-1/2 -translate-y-1/2 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[54%] group-hover:scale-[1.03]">
        <div
          role="img"
          aria-label={label}
          className="relative aspect-square w-full rounded-[26%] bg-gradient-to-b from-[#5B9BD9] to-[#3F7FC0] p-[20%] shadow-[0_18px_40px_-14px_rgba(30,70,120,0.45),inset_0_1px_0_rgba(255,255,255,0.35)] ring-1 ring-white/40"
        >
          {icon}
        </div>
      </div>
    </div>
  );
}

function WindowChrome() {
  return (
    <div className="flex items-center gap-1 border-b border-black/[0.06] bg-[#f6f8fb] px-2 py-1.5">
      <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]" />
      <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]" />
      <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
    </div>
  );
}

/** Shared hairline frame around every project visual: the same thin rule
 *  as the masthead, so screenshots in different brand colours read as
 *  plates on one page. (The thick paper card stays the photo's alone.) */
const MAT = "rounded-[4px] border border-foreground/10 p-[1%]";

const MAT_INNER = "relative overflow-hidden rounded-[2px] bg-[#f6f2ed] dark:bg-[#1d1a18]";

function ProjectVisual(props: { project: Project; priority?: boolean }) {
  return (
    <div className={MAT}>
      <ProjectVisualInner {...props} />
    </div>
  );
}

function ProjectVisualInner({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  if (project.display === "brand") {
    const brand = project.brand;
    const mark = brand?.mark ? BRAND_MARKS[brand.mark] : null;
    const markSize =
      brand?.mark === "oraxai"
        ? "h-8 w-8 sm:h-10 sm:w-10"
        : "h-20 w-20 sm:h-24 sm:w-24";
    return (
      <div
        className={`flex aspect-[16/10] w-full items-center justify-center ${MAT_INNER}`}
        style={brand?.accent ? { background: brand.accent } : undefined}
      >
        {brand?.logo ? (
          <div className="relative h-16 w-52">
            <Image src={brand.logo} alt={brand.wordmark ?? project.title} fill priority={priority} className="object-contain" />
          </div>
        ) : mark ? (
          <div className={`text-foreground/85 ${markSize}`}>{mark}</div>
        ) : (
          <span className="text-title text-foreground/90">
            {brand?.wordmark ?? project.title}
          </span>
        )}
      </div>
    );
  }

  if (project.display === "showcase") {
    return (
      <div className={`${MAT_INNER} px-[7%] pb-[5%] pt-[7%]`}>
        <ShowcaseVisual
          items={project.media.slice(0, 2)}
          mark={project.brand?.mark}
          label={`${project.brand?.wordmark ?? project.title} product screens`}
          priority={priority}
        />
      </div>
    );
  }

  if (project.display === "stack") {
    return <StackedScreens items={project.media.slice(0, 3)} priority={priority} />;
  }

  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px]"
      style={project.mediaAspect ? { aspectRatio: project.mediaAspect } : undefined}
    >
      {renderMedia(project.media[0], priority)}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Featured row — big visual + minimal text (b-berger inspired)        */
/* ------------------------------------------------------------------ */

const FEATURE_ICONS: Record<ProjectFeatureIcon, LucideIcon> = {
  document: FileText,
  users: Users,
  refresh: RefreshCw,
  layers: Layers,
  scan: ScanBarcode,
  chat: MessagesSquare,
  chart: ChartColumn,
  languages: Languages,
  component: Component,
  globe: Globe,
};

/** A clickable project visual: lifts a little on hover, like a print picked up. */
const VISUAL_LINK =
  "block cursor-pointer transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1";

function FeaturedRow({ project, index }: { project: Project; index: number }) {
  const mediaLeft = index % 2 === 1;
  const [galleryOpen, setGalleryOpen] = useState(false);

  const cardLinks = project.links.filter((l) => l.placement !== "detail");
  const caseStudy = cardLinks.find((l) => l.href.startsWith("/"));
  const iconLinks = cardLinks.filter((l) => !l.href.startsWith("/") && l.icon);
  const textLinks = cardLinks.filter((l) => !l.href.startsWith("/") && !l.icon);
  const canExplore = Boolean(caseStudy) || Boolean(project.screens?.length);

  return (
    <motion.article
      // The first row is on screen at load: show it with the page, not after
      // the scripts arrive. The rest still rise in as they are scrolled to.
      initial={index === 0 ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`grid items-center gap-8 lg:gap-14 ${
        // The visual gets a little more width than the text so the two sides weigh the same.
        mediaLeft ? "lg:grid-cols-[1.2fr_1fr]" : "lg:grid-cols-[1fr_1.2fr]"
      }`}
    >
      {/* The visual opens the case study (or the screenshots) too: it is what people click first.
          Kept out of the tab order and from screen readers; the title and the text link carry it. */}
      <div className={mediaLeft ? "lg:order-1" : "lg:order-2"}>
        {caseStudy ? (
          <Link href={caseStudy.href} tabIndex={-1} aria-hidden className={VISUAL_LINK}>
            <ProjectVisual project={project} priority={index === 0} />
          </Link>
        ) : project.screens?.length ? (
          <button
            type="button"
            tabIndex={-1}
            aria-hidden
            onClick={() => setGalleryOpen(true)}
            className={`w-full text-left ${VISUAL_LINK}`}
          >
            <ProjectVisual project={project} priority={index === 0} />
          </button>
        ) : (
          <ProjectVisual project={project} priority={index === 0} />
        )}
      </div>

      <div className={mediaLeft ? "lg:order-2" : "lg:order-1"}>
        <header>
          {project.eyebrow && (
            <p className="text-label font-normal tracking-[0.1em] text-foreground/70">
              {project.eyebrow}
            </p>
          )}

          <h3 className="mt-2 font-serif text-title text-foreground">
            {caseStudy ? (
              <Link href={caseStudy.href} className="transition-colors duration-300 hover:text-accent">
                {project.title}
              </Link>
            ) : (
              project.title
            )}
          </h3>

          {project.subtitle && (
            <p
              className="text-body-lg mt-2 text-accent"
            >
              {project.subtitle}
            </p>
          )}
        </header>

        <div className="text-body-lg mt-5 max-w-lg space-y-4 text-foreground/80">
          {project.summary.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {project.features?.length ? (
          <ul className="mt-5 space-y-3">
            {project.features.map((feature) => {
              const Icon = FEATURE_ICONS[feature.icon];
              return (
                <li key={feature.text} className="flex items-center gap-4">
                  <Icon aria-hidden strokeWidth={1.6} className="h-5 w-5 shrink-0 text-foreground/80" />
                  <span className="text-body text-foreground/80">
                    {feature.text}
                  </span>
                </li>
              );
            })}
          </ul>
        ) : null}

        {project.tags?.length ? (
          <p className="mt-5 text-small text-foreground/70">
            {project.tags.join(" · ")}
          </p>
        ) : null}

        {(canExplore || textLinks.length > 0) && (
          <div className="mt-3 flex flex-col items-start">
            {caseStudy ? (
              <Button href={caseStudy.href} variant="link">
                {caseStudy.label}
                <ArrowRight aria-hidden strokeWidth={2} className="h-[1.1em] w-[1.1em] transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            ) : project.screens?.length ? (
              <Button onClick={() => setGalleryOpen(true)} variant="link">
                Explore project
                <ArrowRight aria-hidden strokeWidth={2} className="h-[1.1em] w-[1.1em] transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            ) : null}

            {textLinks.map((link) => (
              <Button key={link.label} href={link.href} external variant="link">
                {link.label.replace(/[→↗]/g, "").trim()}
                <ArrowRight aria-hidden strokeWidth={2} className="h-[1.1em] w-[1.1em] transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            ))}
          </div>
        )}

        {/* Secondary links on their own line: App Store ↗ · Google Play ↗ · Website ↗ */}
        {iconLinks.length > 0 && (
          <ul
            className={`flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-0 ${
              canExplore || textLinks.length > 0 ? "mt-1" : "mt-4"
            }`}
          >
            {iconLinks.map((link, i) => {
              const cleanLabel = link.label.replace(/[→↗]/g, "").trim();
              return (
                <li key={link.label} className="flex items-center">
                  {i > 0 && (
                    <span aria-hidden className="mx-3 hidden text-foreground/30 sm:inline">
                      ·
                    </span>
                  )}
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link group"
                  >
                    <ProjectLinkIcon name={link.icon!} className="h-4 w-4" />
                    {cleanLabel}
                    <ArrowUpRight aria-hidden strokeWidth={1.75} className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {!caseStudy && project.screens?.length ? (
        <ProjectGallery
          title={project.title}
          screens={project.screens}
          open={galleryOpen}
          onClose={() => setGalleryOpen(false)}
        />
      ) : null}
    </motion.article>
  );
}

/* ------------------------------------------------------------------ */
/* Experiments — small, quiet list                                    */
/* ------------------------------------------------------------------ */

function ExperimentItem({ project }: { project: Project }) {
  const primaryHref = project.links[0]?.href ?? "#";
  return (
    <a
      href={primaryHref}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
    >
      {/* Same hairline frame as the featured projects, at a smaller scale */}
      <div className={MAT}>
        <div className="relative aspect-video w-full overflow-hidden rounded-[2px]">
          <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
            {renderMedia(project.media[0])}
          </div>
        </div>
      </div>
      <h4
        className="mt-4 text-name font-medium text-foreground/90 group-hover:text-foreground"
      >
        {project.title}
      </h4>
      <p className="text-body mt-1 text-foreground/80">
        {project.summary[0]}
      </p>
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                            */
/* ------------------------------------------------------------------ */

export default function Projects() {
  const featured = projects.filter((p) => p.category === "Product & Systems");
  const experiments = projects.filter((p) => p.category === "Experiments");

  return (
    <PageSection id="projects">
      {/* Clip sideways only: tilted visuals may rise above their box and must not be cut flat */}
      <div className="w-full overflow-x-clip">
        <SectionContainer>
          <SectionHeader
            title="Featured Work"
            subtitle="Selected work across enterprise platforms, product engineering, and independent ventures."
          />

          <div className="space-y-18 lg:space-y-20">
            {featured.map((project, idx) => (
              <FeaturedRow key={project.title} project={project} index={idx} />
            ))}
          </div>

          {experiments.length > 0 && (
            <Subsection
              label="Experiments"
              className="mt-24!"
              description="Smaller builds for exploring ideas, APIs, and interaction patterns."
            >
              <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {experiments.map((project) => (
                  <ExperimentItem key={project.title} project={project} />
                ))}
              </div>
            </Subsection>
          )}
        </SectionContainer>
      </div>
    </PageSection>
  );
}