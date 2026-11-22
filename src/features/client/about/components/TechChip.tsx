type TechChipProps = {
  label: string;
  delay: number;
  dotClassName: string;
  className: string;
};

export function TechChip({
  label,
  delay,
  dotClassName,
  className,
}: TechChipProps) {
  return (
    <div className={`absolute ${className}`}>
      <div
        className="hero-float surface flex items-center gap-2 border-2 border-(--edge) px-3 py-1.5 text-xs font-semibold shadow-sm"
        style={{ animationDelay: `${delay}ms` }}
      >
        <span className={`size-2 ${dotClassName}`} />
        {label}
      </div>
    </div>
  );
}
