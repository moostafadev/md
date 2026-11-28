import type { CategoryFilterProps } from "../types";

const BASE_CLASS =
  "focus-ring cursor-pointer whitespace-nowrap border-2 border-edge px-3 py-1 text-xs font-medium transition-colors";

const getChipClass = (selected: boolean) =>
  `${BASE_CLASS} ${
    selected
      ? "bg-primary text-primary-foreground"
      : "bg-card text-muted-foreground hover:bg-accent hover:text-accent-foreground"
  }`;

export function CategoryFilter({
  categories,
  active,
  labels,
  onSelect,
}: CategoryFilterProps) {
  return (
    <div
      role="group"
      aria-label={labels.categoriesLabel}
      className="flex gap-2 overflow-x-auto pb-1.5"
    >
      <button
        type="button"
        aria-pressed={active === null}
        onClick={() => onSelect(null)}
        className={getChipClass(active === null)}
      >
        {labels.allCategories}
      </button>

      {categories.map((category) => (
        <button
          key={category}
          type="button"
          aria-pressed={active === category}
          onClick={() => onSelect(category)}
          className={getChipClass(active === category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
