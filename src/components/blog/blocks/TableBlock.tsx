import type { BlockOf } from "@/shared/blog/blocks";

import { InlineText } from "../InlineText";

export function TableBlock({ block }: { block: BlockOf<"table"> }) {
  const head = block.header ? block.rows[0] : undefined;
  const body = block.header ? block.rows.slice(1) : block.rows;

  return (
    <div className="overflow-x-auto border-2 border-edge">
      <table className="w-full min-w-max border-collapse text-sm">
        {head && (
          <thead className="bg-secondary">
            <tr>
              {head.map((cell, index) => (
                <th
                  key={index}
                  className="border-b-2 border-edge px-3 py-2 text-start font-semibold"
                >
                  <InlineText text={cell} />
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {body.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              className="border-b border-border last:border-b-0"
            >
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="px-3 py-2 align-top leading-7">
                  <InlineText text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
