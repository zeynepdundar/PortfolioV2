import AmbientLayer from "./ambient/AmbientLayer";

/**
 * Page background: the base page colour with a faint, slowly moving paper
 * surface (see ambient/Veil). Fixed behind all content, non-interactive.
 */
export default function Background() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ background: "var(--background)" }}
    >
      <AmbientLayer />
    </div>
  );
}
