export function PageSection({
    id,
    children,
  }: {
    id: string;
    children: React.ReactNode;
  }) {
    return (
      <section
        id={id}
        className="min-h-screen flex items-start pt-36 sm:pt-40"
      >
        {children}
      </section>
    );
  }
  