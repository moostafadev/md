type StepProgressProps = {
  current: number;
  total: number;
  label: string;
};

export function StepProgress({ current, total, label }: StepProgressProps) {
  const progress = current / total;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="font-semibold text-primary">{label}</span>
        <span className="text-muted-foreground">
          {Math.round(progress * 100)}%
        </span>
      </div>

      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={current}
        className="h-2 overflow-hidden border-2 border-(--edge) bg-card"
      >
        <div
          className="h-full origin-left bg-primary transition-transform duration-300 ease-out rtl:origin-right"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </div>
  );
}
