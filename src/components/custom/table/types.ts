import type { ComponentPropsWithoutRef, ReactNode } from "react";

export interface TableProps {
  caption: string;
  children: ReactNode;
  className?: string;
  tableClassName?: string;
}

export type TableSectionProps = ComponentPropsWithoutRef<"tbody">;

export type TableRowProps = ComponentPropsWithoutRef<"tr">;

export type TableHeadCellProps = ComponentPropsWithoutRef<"th">;

export type TableCellProps = ComponentPropsWithoutRef<"td">;
