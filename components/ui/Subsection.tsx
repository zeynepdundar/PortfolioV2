type SubsectionProps = {
  label: string;
  description?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
};

/** A titled block inside a section (Work, Experiments …): divider, serif title, optional lead. */
export function Subsection({ label, description, children, className = "" }: SubsectionProps) {
  return (
    <div className={`mt-14 border-t border-foreground/10 pt-12 ${className}`.trim()}>
      <h2
        className="text-3xl tracking-tight text-foreground/90 sm:text-4xl"
        style={{ fontFamily: "var(--font-perfectly-nineties)" }}
      >
        {label}
      </h2>
      {description && (
        <div className="text-body-lg mt-4 max-w-2xl text-foreground/80">{description}</div>
      )}
      {children}
    </div>
  );
}
