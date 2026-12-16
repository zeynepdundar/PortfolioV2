/** Default space below the masthead; a section may pass its own (e.g. the hero). */
const DEFAULT_TOP = "pt-36 sm:pt-40";

export function PageSection({
  id,
  children,
  top = DEFAULT_TOP,
}: {
  id: string;
  children: React.ReactNode;
  /** Top padding classes, replacing the default. */
  top?: string;
}) {
  return (
    <section id={id} className={`min-h-screen flex items-start ${top}`}>
      {children}
    </section>
  );
}
