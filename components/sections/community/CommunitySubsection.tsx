import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Subsection } from "@/components/ui/Subsection";
import { communityItems, type CommunityItem } from "@/data/community";

/** One photo on top of two blank prints, slightly tilted, like a small stack of photos. */
function PhotoStack({ image }: { image: NonNullable<CommunityItem["image"]> }) {
  return (
    <div className="relative mx-auto w-full max-w-[17rem] py-2">
      <div aria-hidden className="absolute inset-x-3 top-1 bottom-2 rotate-[4deg] rounded-sm bg-white shadow-[0_10px_24px_-12px_rgba(0,0,0,0.25)] dark:bg-neutral-200" />
      <div aria-hidden className="absolute inset-x-2 top-2 bottom-1 -rotate-[2.5deg] rounded-sm bg-white shadow-[0_10px_24px_-12px_rgba(0,0,0,0.25)] dark:bg-neutral-200" />
      <div className="relative -rotate-[1.5deg] rounded-sm bg-white p-2 shadow-[0_18px_36px_-14px_rgba(0,0,0,0.35)] dark:bg-neutral-200">
        {/* Same shape for every photo, so the cards line up */}
        <div className={`relative aspect-[16/10] w-full overflow-hidden ${image.contain ? "bg-black" : ""}`}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 640px) 80vw, 17rem"
            className={image.contain ? "object-contain" : "object-cover"}
          />
        </div>
      </div>
    </div>
  );
}

type Row = { title: string; category?: string; items: CommunityItem[] };

/** One row per entry, or per group when several entries belong together. Unfinished (TODO) entries stay out. */
function getRows(): Row[] {
  const rows: Row[] = [];
  for (const item of communityItems) {
    if (item.personal || item.period === "TODO") continue;
    const title = item.group ?? item.name;
    const row = rows.find((existing) => existing.title === title);
    if (row) row.items.push(item);
    else rows.push({ title, category: item.category, items: [item] });
  }
  return rows;
}

function Details({ item }: { item: CommunityItem }) {
  const site = item.href ? new URL(item.href).hostname.replace(/^www\./, "") : null;

  return (
    <div className={`grid gap-6 ${item.image ? "sm:grid-cols-[minmax(0,1fr)_17rem] sm:items-center sm:gap-10" : ""}`}>
      <div className="max-w-xl">
        <p className="text-body text-accent">{[item.role, item.period].filter(Boolean).join(" · ")}</p>
        <p className="mt-2 text-body text-foreground/80">{item.description}</p>
        {item.href && site && (
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1 border-b border-foreground/20 pb-0.5 text-body text-foreground/80 transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            {site}
            <ArrowUpRight aria-hidden className="h-3.5 w-3.5" strokeWidth={1.75} />
          </a>
        )}
      </div>
      {item.image && <PhotoStack image={item.image} />}
    </div>
  );
}

/** University-era community work, research and volunteering. Rendered from About when enabled. */
export function CommunitySubsection() {
  return (
    <Subsection
      label="Community"
      description={<p>Beyond work, I&apos;ve been involved in research, entrepreneurship, and engineering communities.</p>}
    >
      {/* Same name on every <details>, so opening one row closes the others */}
      <div className="mt-6 max-w-[54rem]">
        {getRows().map((row) => (
          <details key={row.title} name="community" className="disclosure group border-b border-foreground/10">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
              <div>
                <h3
                  className="text-name font-medium text-foreground transition-colors duration-200 group-hover:text-accent"
                >
                  {row.title}
                </h3>
                {row.category && <p className="mt-1 text-small text-foreground/70">{row.category}</p>}
              </div>
              {/* Hairline plus; its upright stroke folds away when the row opens, leaving a minus */}
              <span aria-hidden className="relative size-3.5 shrink-0 text-accent">
                <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current" />
                <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-current transition-transform duration-[450ms] ease-out group-open:scale-y-0" />
              </span>
            </summary>
            <div className="space-y-8 pb-8 pt-1">
              {row.items.map((item) => (
                <Details key={item.name} item={item} />
              ))}
            </div>
          </details>
        ))}
      </div>
    </Subsection>
  );
}
