import { Card } from "@/components/custom/card";

import { getStats } from "../data";
import type { AboutSectionProps } from "../types";
import { Reveal } from "./Reveal";

export function StatsStrip({ locale }: AboutSectionProps) {
  const stats = getStats(locale);

  return (
    <section className="container py-8 md:py-12">
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 0.08} className="h-full">
            <Card className="flex h-full min-h-24 flex-col justify-center gap-1 p-3 md:p-4">
              <p className="whitespace-nowrap text-4xl font-bold text-primary md:text-5xl">
                {stat.value}
              </p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
