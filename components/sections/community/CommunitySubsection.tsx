import Image from "next/image";
import { Subsection } from "@/components/ui/Subsection";
import { communityItems } from "@/data/community";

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
      <ul className="mt-10 max-w-2xl divide-y divide-foreground/10 border-y border-foreground/10">
        {communityItems.filter((item) => !item.personal).map((item) => (
          <li key={item.name} className="grid gap-1 py-5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6">
            <span className="text-meta">{item.period}</span>
            <div>
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-body font-medium text-foreground underline-offset-4 transition-colors duration-300 hover:text-accent hover:underline"
                >
                  {item.name}
                </a>
              ) : (
                <span className="text-body font-medium text-foreground">{item.name}</span>
              )}
              <p className="mt-1 text-body text-foreground/70">{item.description}</p>
              {item.image && (
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  width={item.image.width}
                  height={item.image.height}
                  sizes="(max-width: 640px) 100vw, 32rem"
                  className="mt-4 w-full max-w-lg rounded-xl object-cover"
                />
              )}
            </div>
          </li>
        ))}
      </ul>
    </Subsection>
  );
}
