import { Card } from "@/components/custom/card";

import { PROFILE_CODE, TECH_CHIPS, WINDOW_DOTS } from "../constants";
import { CodeLine } from "./CodeLine";
import { TechChip } from "./TechChip";

export function ProfileWindow() {
  const stack = PROFILE_CODE.stack.map((item) => `"${item}"`).join(", ");

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-md py-7 sm:py-5 md:max-w-none"
    >
      <Card className="flex flex-col overflow-hidden">
        <div className="flex items-center gap-1.5 border-b-2 border-(--edge) bg-secondary px-2 py-2 sm:gap-2 sm:px-3">
          {WINDOW_DOTS.map((dot) => (
            <span key={dot} className={`size-2 shrink-0 sm:size-2.5 ${dot}`} />
          ))}

          <span
            dir="ltr"
            className="ms-auto truncate font-mono text-[10px] text-muted-foreground sm:text-xs"
          >
            developer.ts
          </span>
        </div>

        <pre
          dir="ltr"
          className="overflow-x-auto p-3 text-left font-mono text-[11px] leading-6 sm:p-5 sm:text-sm sm:leading-7"
        >
          <code>
            <CodeLine order={0}>
              <span className="text-primary">const</span> developer = {"{"}
            </CodeLine>
            <CodeLine order={1} indent>
              <span className="text-info">name</span>:{" "}
              <span className="text-success">{`"${PROFILE_CODE.name}"`}</span>,
            </CodeLine>
            <CodeLine order={2} indent>
              <span className="text-info">role</span>:{" "}
              <span className="text-success">{`"${PROFILE_CODE.role}"`}</span>,
            </CodeLine>
            <CodeLine order={3} indent>
              <span className="text-info">stack</span>: [
              <span className="text-success">{stack}</span>],
            </CodeLine>
            <CodeLine order={4} indent>
              <span className="text-info">since</span>:{" "}
              <span className="text-warning">{PROFILE_CODE.since}</span>,
            </CodeLine>
            <CodeLine order={5} indent>
              <span className="text-info">focus</span>:{" "}
              <span className="text-success">{`"${PROFILE_CODE.focus}"`}</span>,
            </CodeLine>
            <CodeLine order={6}>
              {"};"}
              <span className="hero-blink ms-1 inline-block h-4 w-0.5 bg-primary align-middle" />
            </CodeLine>
          </code>
        </pre>
      </Card>

      {TECH_CHIPS.map((chip) => (
        <TechChip key={chip.label} {...chip} />
      ))}
    </div>
  );
}
