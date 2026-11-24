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
        className="hero-float surface flex items-center gap-1.5 border-2 border-(--edge) px-2 py-1 text-[10px] font-semibold whitespace-nowrap edge-shadow sm:gap-2 sm:px-3 sm:py-1.5 sm:text-xs"
        style={{ animationDelay: `${delay}ms` }}
      >
        <span className={`size-2 ${dotClassName}`} />
        {label}
      </div>
    </div>
  );
}
