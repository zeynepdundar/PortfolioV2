import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Subsection } from "@/components/ui/Subsection";
import { communityItems, type CommunityItem } from "@/data/community";

/** A label-and-value pair inside a card: DESC., SITE, TAKEAWAYS. */
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-foreground/85">{label}</p>
      <div className="mt-1.5 text-body text-foreground/80">{children}</div>
    </div>
  );
}

/** One photo on top of two blank prints, slightly tilted, like a small stack of photos. */
function PhotoStack({ image }: { image: NonNullable<CommunityItem["image"]> }) {
  // Follow the photo's own shape, between 4:3 and 16:9, so slides and wide shots aren't cut off.
  const ratio = Math.min(16 / 9, Math.max(4 / 3, image.width / image.height));
  return (
    <div className="relative mx-auto w-full max-w-[17rem] pt-3 sm:mx-0">
      <div aria-hidden className="absolute inset-x-3 top-1 bottom-2 rotate-[4deg] rounded-sm bg-white shadow-[0_10px_24px_-12px_rgba(0,0,0,0.25)] dark:bg-neutral-200" />
      <div aria-hidden className="absolute inset-x-2 top-2 bottom-1 -rotate-[2.5deg] rounded-sm bg-white shadow-[0_10px_24px_-12px_rgba(0,0,0,0.25)] dark:bg-neutral-200" />
      <div className="relative -rotate-[1.5deg] rounded-sm bg-white p-2 shadow-[0_18px_36px_-14px_rgba(0,0,0,0.35)] dark:bg-neutral-200">
        <div className="relative w-full overflow-hidden" style={{ aspectRatio: ratio }}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 640px) 80vw, 17rem"
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}

function CommunityCard({ item }: { item: CommunityItem }) {
  const site = item.href ? new URL(item.href).hostname.replace(/^www\./, "") : null;

  return (
    <article className="rounded-2xl border border-foreground/10 bg-background/70 p-6 shadow-[0_1px_0_rgba(0,0,0,0.02)] sm:p-8">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h3
            className="text-[1.6rem] leading-tight tracking-tight text-foreground"
            style={{ fontFamily: "var(--font-perfectly-nineties)" }}
          >
            {item.name}
          </h3>
          <p className="mt-1 text-body italic text-foreground/60">
            {[item.role, item.period].filter(Boolean).join(", ")}
          </p>
        </div>
        {item.category && (
          <span className="shrink-0 pt-2 text-sm font-medium text-foreground/40">{item.category}</span>
        )}
      </header>

      <div className={`mt-8 grid gap-8 ${item.image ? "sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:items-start" : ""}`}>
        <div className="space-y-5">
          <Field label="Desc.">{item.description}</Field>
          {item.href && site && (
            <Field label="Site">
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 border-b border-foreground/20 pb-0.5 transition-colors duration-300 hover:border-accent hover:text-accent"
              >
                {site}
                <ArrowUpRight aria-hidden className="h-3.5 w-3.5" strokeWidth={1.75} />
              </a>
            </Field>
          )}
          {item.takeaways && <Field label="Takeaways">{item.takeaways}</Field>}
        </div>
        {item.image && <PhotoStack image={item.image} />}
      </div>
    </article>
  );
}

/** University-era community work: organizing, incubator, hackathons. Rendered from About when enabled. */
export function CommunitySubsection() {
  return (
    <Subsection
      label="Community"
      description={
        <p>
          Beyond work: student organizations, startup events and hackathons that got me into building products — and
          eventually led to co-founding BookSwap — plus research and volunteering.
        </p>
      }
    >
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {communityItems
          .filter((item) => !item.personal)
          .map((item) => (
            <CommunityCard key={item.name} item={item} />
          ))}
      </div>
    </Subsection>
  );
}
