/**
 * The site's signature mark: a thin, softly arched pencil line in the accent
 * colour, with a lighter second pass, drawn in from left to right when it
 * appears. Used under "people use" in the hero and under the active nav link.
 *
 * Position it with `className` (it is absolutely positioned by the caller).
 * `filterId` must be unique on the page.
 */
// Nav links: drawn right away and quicker, so it keeps up with the click.
// (Reduced motion still wins: globals.css sets the animation to none.)
const QUICK_DRAW = {
  animationDuration: "0.45s",
  animationDelay: "0s",
  animationTimingFunction: "cubic-bezier(0.25, 0.8, 0.35, 1)",
};

export function PencilLine({
  filterId,
  className = "",
  quick = false,
}: {
  filterId: string;
  className?: string;
  /** Draw immediately and faster (for UI feedback such as the active nav link). */
  quick?: boolean;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 20"
      preserveAspectRatio="none"
      className={`pencil-draw pointer-events-none overflow-visible ${className}`}
      style={quick ? QUICK_DRAW : undefined}
    >
      <defs>
        {/* Fine grain wobble so the line reads as graphite, not a vector stroke */}
        <filter id={filterId} x="-2%" y="-100%" width="104%" height="300%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.2" />
        </filter>
      </defs>
      <g filter={`url(#${filterId})`} fill="none" stroke="var(--accent)" strokeLinecap="round">
        <path d="M2 16 Q 100 6, 197 12" strokeWidth="1.6" strokeOpacity="0.7" vectorEffect="non-scaling-stroke" />
        <path d="M18 17.5 Q 100 8.5, 184 14" strokeWidth="1" strokeOpacity="0.35" vectorEffect="non-scaling-stroke" />
      </g>
    </svg>
  );
}
