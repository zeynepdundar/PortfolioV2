import { ArrowUpRight } from "lucide-react";

const ELSEWHERE = [
  { href: "https://github.com/zeynepdundar", label: "GitHub" },
  { href: "https://www.linkedin.com/in/zeynep-dundar/", label: "LinkedIn" },
  { href: "/docs/cv.pdf", label: "CV" },
];


export default function Footer() {
  return (
    <footer className="mt-24">
      <div className="mx-auto max-w-6xl px-6 flex flex-col items-center gap-4 text-small text-muted">
        {/* Colophon links: where else to find me (replaces the old floating side rail) */}
        <nav aria-label="Elsewhere" className="flex items-center gap-3 text-foreground/70">
          {ELSEWHERE.map(({ href, label }, i) => (
            <span key={label} className="flex items-center gap-3">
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
                  className="size-3.5 opacity-60 transition-transform duration-300 group-hover:-translate-y-px group-hover:translate-x-px"
                  strokeWidth={1.75}
                />
              </a>
            </span>
          ))}
        </nav>
        <p>
          © {new Date().getFullYear()} Zeynep Dündar. All rights reserved.
        </p>
        <p className="text-muted">
          Built with{" "}
          <a
            href="https://nextjs.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground/70 transition-colors duration-300 hover:text-accent"
          >
            Next.js
          </a>{" "}
          and hosted on{" "}
          <a
            href="https://vercel.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground/70 transition-colors duration-300 hover:text-accent"
          >
            Vercel
          </a>
          . Source code available on{" "}
          <a
            href="https://github.com/zeynepdundar/PortfolioV2"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground/70 transition-colors duration-300 hover:text-accent"
          >
            GitHub
          </a>.
        </p>

      </div>
    </footer>
  );
}
