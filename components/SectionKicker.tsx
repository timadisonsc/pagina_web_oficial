type SectionKickerProps = {
  index?: string;
  label: string;
  light?: boolean;
};

export function SectionKicker({ index, label, light = false }: SectionKickerProps) {
  return (
    <div className={`section-kicker${light ? " light" : ""}`}>
      <span>{index ? `${index} / ${label}` : label}</span>
      <span className="kicker-rule" aria-hidden="true" />
    </div>
  );
}
