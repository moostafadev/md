"use client";

import { Plus, X } from "lucide-react";

import { Button } from "@/components/custom/button";
import { Switch } from "@/components/custom/switch";
import { BLOG_LIMITS } from "@/shared/blog/constants";

import type { BlockEditorProps } from "../types";

const CELL_CLASS =
  "w-full min-w-32 border-2 border-edge bg-card px-2 py-1.5 text-sm outline-none transition-colors focus:border-primary";

export function TableEditor({
  block,
  onChange,
  dir,
  labels,
}: BlockEditorProps<"table">) {
  const copy = labels.table;
  const rows = block.rows;
  const columns = rows[0]?.length ?? 0;

  const setRows = (next: string[][]) => onChange({ ...block, rows: next });

  const setCell = (rowIndex: number, cellIndex: number, value: string) =>
    setRows(
      rows.map((row, r) =>
        r === rowIndex
          ? row.map((cell, c) => (c === cellIndex ? value : cell))
          : row,
      ),
    );

  const addRow = () => setRows([...rows, Array<string>(columns || 2).fill("")]);

  const addColumn = () => setRows(rows.map((row) => [...row, ""]));

  const removeRow = (rowIndex: number) =>
    setRows(rows.filter((_, r) => r !== rowIndex));

  const removeColumn = (cellIndex: number) =>
    setRows(rows.map((row) => row.filter((_, c) => c !== cellIndex)));

  return (
    <div className="flex flex-col gap-3">
      <Switch
        checked={block.header}
        label={copy.header}
        shadow={false}
        onCheckedChange={(header) => onChange({ ...block, header })}
      />

      <div className="overflow-x-auto pb-1">
        <table className="border-separate border-spacing-1">
          <thead>
            <tr>
              {Array.from({ length: columns }, (_, index) => (
                <th key={index} className="text-center">
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    color="DANGER"
                    onClick={() => removeColumn(index)}
                    aria-label={copy.removeColumn}
                    className="size-6"
                  >
                    <X aria-hidden="true" className="size-3.5" />
                  </Button>
                </th>
              ))}
              <th />
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex}>
                    <input
                      dir={dir}
                      value={cell}
                      onChange={(event) =>
                        setCell(rowIndex, cellIndex, event.target.value)
                      }
                      className={CELL_CLASS}
                    />
                  </td>
                ))}
                <td>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    color="DANGER"
                    onClick={() => removeRow(rowIndex)}
                    aria-label={copy.removeRow}
                    className="size-6"
                  >
                    <X aria-hidden="true" className="size-3.5" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          size="sm"
          variant="outline"
          color="NEUTRAL"
          disabled={rows.length >= BLOG_LIMITS.table.rows}
          onClick={addRow}
        >
          <Plus aria-hidden="true" className="size-4" />
          {copy.addRow}
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          color="NEUTRAL"
          disabled={columns >= BLOG_LIMITS.table.cols || rows.length === 0}
          onClick={addColumn}
        >
          <Plus aria-hidden="true" className="size-4" />
          {copy.addColumn}
        </Button>
      </div>
    </div>
  );
}
