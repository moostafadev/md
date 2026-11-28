import type {
  TableCellProps,
  TableHeadCellProps,
  TableProps,
  TableRowProps,
  TableSectionProps,
} from "./types";

export function Table({
  caption,
  children,
  className = "",
  tableClassName = "",
}: TableProps) {
  return (
    <div
      className={`max-w-full overflow-x-auto overscroll-x-contain [scrollbar-width:thin] ${className}`}
    >
      <table
        className={`w-full border-collapse text-start text-sm whitespace-nowrap ${tableClassName}`}
      >
        <caption className="sr-only">{caption}</caption>
        {children}
      </table>
    </div>
  );
}

export function TableHead({ className = "", ...props }: TableSectionProps) {
  return (
    <thead
      {...props}
      className={`border-b-2 border-edge bg-secondary/50 ${className}`}
    />
  );
}

export function TableBody({ className = "", ...props }: TableSectionProps) {
  return <tbody {...props} className={`divide-y divide-border ${className}`} />;
}

export function TableRow({ className = "", ...props }: TableRowProps) {
  return (
    <tr
      {...props}
      className={`transition-colors hover:bg-accent/40 ${className}`}
    />
  );
}

export function TableHeadCell({
  className = "",
  ...props
}: TableHeadCellProps) {
  return (
    <th
      scope="col"
      {...props}
      className={`px-2 py-3 text-start text-xs font-semibold text-muted-foreground sm:px-3 md:px-4 ${className}`}
    />
  );
}

export function TableCell({ className = "", ...props }: TableCellProps) {
  return (
    <td
      {...props}
      className={`px-2 py-3 align-middle sm:px-3 md:px-4 ${className}`}
    />
  );
}
