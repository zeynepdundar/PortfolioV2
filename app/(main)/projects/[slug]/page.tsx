import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageSection } from "@/components/ui/PageSection";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { getProjectBySlug, projects } from "@/data/projects";
import { ProjectLinkIcon } from "@/components/ui/ProjectLinkIcon";
import { pageMetadata } from "@/lib/site";
import { LazyVideo } from "@/components/ui/LazyVideo";
import { posterFor } from "@/lib/media";

export function generateStaticParams() {
  return projects
    .filter((p) => typeof p.slug === "string")
    .map((p) => ({ slug: p.slug as string }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  // Link previews (LinkedIn, WhatsApp, Slack) show the project's own image, else the site's.
  return pageMetadata({
    title: project.title,
    description: project.details?.headline ?? project.summary[0],
    path: `/projects/${slug}`,
    image: project.ogImage
      ? { url: project.ogImage, width: 1200, height: 627, alt: project.title }
      : undefined,
  });
}

export default async function ProjectDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const details = project.details;

  return (
    <div className="w-full">
      <PageSection id={`project-${project.slug}`}>
        <SectionContainer className="w-full pb-4">
          {/* Back */}
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-small font-medium text-foreground/70 transition-colors duration-300 hover:text-foreground"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-0.5">
              ←
            </span>{" "}
            Back to work
          </Link>

          {/* Header */}
          <header className="mt-8 max-w-3xl">
            {project.eyebrow && (
              <p className="text-meta normal-case">{project.eyebrow}</p>
            )}
            <h1
              className="mt-3 flex items-center gap-4 font-serif text-title-lg text-foreground/90"
            >
              {project.appIcon && (
                <Image
                  src={project.appIcon}
                  alt=""
                  width={56}
                  height={56}
                  className="h-[1.15em] w-[1.15em] shrink-0 rounded-[22%] shadow-[0_8px_20px_-10px_rgba(0,0,0,0.45)]"
                />
              )}
              {project.title}
            </h1>
            <p className="mt-4 text-body-lg text-foreground/80">
              {details?.headline ?? project.summary[0]}
            </p>

            {/* Tech + links */}
            {project.tech?.length ? (
              <p className="mt-6 text-small text-foreground/70">
                {project.tech.join("  ·  ")}
              </p>
            ) : null}
            {/* Product links — card-only links (e.g. the case study itself) are skipped */}
            <div className="mt-6 flex flex-wrap gap-3">
              {project.links
                .filter((link) => link.placement !== "card" && !link.href.startsWith("/"))
                .map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full border border-border/50 px-4 py-2 text-small font-medium text-foreground/70 transition-colors duration-300 hover:border-foreground/40 hover:text-foreground"
                  >
                    {link.icon && <ProjectLinkIcon name={link.icon} />}
                    {link.label}
                    <span className="text-foreground/50 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-foreground">
                      ↗
                    </span>
                  </a>
                ))}
            </div>
          </header>

          {/* Demo video (portrait phone recording) */}
          {project.demoVideo && (
            <div className="mt-16 flex flex-col items-center">
              <div className="w-full max-w-[300px] overflow-hidden rounded-[2rem] border border-border/40 bg-foreground/[0.03] p-2 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.55)]">
                <div className="relative aspect-[484/1036] w-full overflow-hidden rounded-[1.6rem]">
                  <LazyVideo src={project.demoVideo} className="h-full w-full object-cover" />
                </div>
              </div>
              <p className="mt-4 text-label text-muted-foreground">App demo</p>
            </div>
          )}

          {/* Screenshot walkthrough */}
          {project.screens?.length ? (
            <div className="mt-16">
              <p className="text-meta mb-8">Product walkthrough</p>
              <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-4">
                {project.screens.map((screen) => (
                  <figure key={screen.src} className="flex flex-col">
                    <div className="overflow-hidden rounded-[1.6rem] border border-border/40 bg-foreground/[0.03] p-1.5 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.5)]">
                      <div className="relative aspect-[1170/2532] w-full overflow-hidden rounded-[1.25rem]">
                        <Image
                          src={screen.src}
                          alt={screen.caption}
                          fill
                          sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 240px"
                          className="object-cover"
                        />
                      </div>
                    </div>
                    <figcaption className="mt-3 text-label text-muted-foreground">
                      {screen.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ) : null}

          {/* Web app screenshots (landscape), shown after the phone walkthrough */}
          {project.screens?.length && project.webScreens?.length ? (
            <div className="mt-20">
              <p className="text-meta mb-8">On the web</p>
              <div className="grid gap-x-6 gap-y-10 md:grid-cols-2">
                {project.webScreens.map((screen) => (
                  <figure key={screen.src} className="flex flex-col">
                    <div className="overflow-hidden rounded-2xl border border-border/40 shadow-[0_24px_50px_-28px_rgba(0,0,0,0.45)]">
                      <div className="relative aspect-[1800/992] w-full">
                        <Image
                          src={screen.src}
                          alt={screen.caption}
                          fill
                          sizes="(max-width: 768px) 100vw, 520px"
                          className="object-cover object-top"
                        />
                      </div>
                    </div>
                    <figcaption className="mt-3 text-label text-muted-foreground">
                      {screen.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ) : null}

          {!project.screens?.length && (
            /* Fallback: landscape media grid for non-app projects */
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {project.media.map((item, idx) => (
                <div
                  key={`${item.src}-${idx}`}
                  className={`overflow-hidden rounded-2xl border border-border/40 shadow-xl ${
                    idx === 0 ? "md:col-span-2" : ""
                  }`}
                >
                  <div className="relative aspect-video w-full">
                    {item.type === "video" ? (
                      <video
                        src={item.src}
                        poster={posterFor(item.src)}
                        preload="none"
                        controls
                        playsInline
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 860px"
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </SectionContainer>
      </PageSection>

      {/* Overview / highlights / scope */}
      <section className="w-full bg-foreground/[0.03] py-16">
        <SectionContainer>
          <div className="grid gap-16 lg:grid-cols-[1.5fr_1fr]">
            <div className="space-y-6">
              <p className="text-meta">Overview</p>
              <div className="space-y-5 text-body-lg text-foreground/80">
                {(details?.overview ?? project.summary).map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </div>

            <div className="space-y-10 border-l border-border/30 pl-6 lg:pl-12">
              {details?.highlights?.length ? (
                <div className="space-y-4">
                  <h3 className="text-meta">Highlights</h3>
                  <ul className="space-y-3 text-body text-foreground/80">
                    {details.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          aria-hidden
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {details?.scope?.length ? (
                <div className="space-y-4">
                  <h3 className="text-meta">My role &amp; scope</h3>
                  <ul className="space-y-3 text-body text-foreground/80">
                    {details.scope.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          aria-hidden
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </div>
        </SectionContainer>
      </section>

      {/* Deep dive: one engineering decision */}
      {details?.deepDive && (
        <section className="w-full py-20">
          <SectionContainer>
            <div className="max-w-3xl">
              <p className="text-meta">Engineering</p>
              <h2
                className="mt-3 font-serif text-title text-foreground/90"
              >
                {details.deepDive.title}
              </h2>

              <h3 className="text-meta mt-12">The problem</h3>
              <div className="mt-4 space-y-4 text-body-lg text-foreground/80">
                {details.deepDive.problem.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>

              <h3 className="text-meta mt-12">Options I weighed</h3>
              <ol className="mt-4 space-y-5">
                {details.deepDive.options.map((option, i) => (
                  <li key={option.name} className="flex gap-4">
                    <span className="mt-0.5 text-small tabular-nums text-foreground/70">{i + 1}</span>
                    <div>
                      <p className="font-medium text-foreground/85">{option.name}</p>
                      <p className="mt-1 text-body text-foreground/65">{option.verdict}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <h3 className="text-meta mt-12">What I built</h3>
              <div className="mt-4 space-y-4 text-body-lg text-foreground/80">
                {details.deepDive.decision.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>

              <h3 className="text-meta mt-12">Result</h3>
              <dl className="mt-6 grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-4">
                {details.deepDive.results.map((metric) => (
                  <div key={metric.label}>
                    <dt className="sr-only">{metric.label}</dt>
                    <dd className="text-title text-foreground/90">{metric.value}</dd>
                    <dd className="mt-1 text-small text-foreground/70">{metric.label}</dd>
                  </div>
                ))}
              </dl>
              {details.deepDive.resultsNote && (
                <p className="mt-6 text-label text-muted-foreground">
                  {details.deepDive.resultsNote}
                </p>
              )}
            </div>
          </SectionContainer>
        </section>
      )}
    </div>
  );
}
