export default function SectionHeading({ id, children }: { id: string; children: string }) {
  return (
    <h2 id={id} className="text-accent-primary mb-3.5 text-sm font-medium">
      <span aria-hidden="true" className="text-text-muted mr-1.5">
        ##
      </span>
      {children}
    </h2>
  );
}
