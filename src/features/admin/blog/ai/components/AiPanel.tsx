"use client";

import { Sparkles } from "lucide-react";
import { useState } from "react";

import { Tabs } from "@/components/custom/tabs";

import { AI_TABS } from "../constants";
import type { AiTab } from "../constants";
import { AI_CONTENT } from "../content";
import type { AiPanelProps } from "../types";
import { GenerateTab } from "./GenerateTab";
import { ImagesTab } from "./ImagesTab";
import { SeoTab } from "./SeoTab";
import { SuggestTab } from "./SuggestTab";
import { TranslateTab } from "./TranslateTab";

export function AiPanel(props: AiPanelProps) {
  const [tab, setTab] = useState<AiTab>("generate");

  return (
    <section className="flex flex-col gap-4 border-2 border-primary/30 bg-primary/5 p-4">
      <div className="flex flex-col gap-1">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-primary">
          <Sparkles aria-hidden="true" className="size-4" />
          {AI_CONTENT.title}
        </h2>
        <p className="text-xs leading-6 text-muted-foreground">
          {AI_CONTENT.hint}
        </p>
      </div>

      <Tabs<AiTab>
        label={AI_CONTENT.tabsLabel}
        value={tab}
        onChange={setTab}
        items={AI_TABS.map((value) => ({
          value,
          label: AI_CONTENT.tabs[value],
        }))}
      />

      <div hidden={tab !== "generate"}>
        <GenerateTab
          {...props}
          initialTopic={props.initialPrompt?.topic}
          initialNotes={props.initialPrompt?.notes}
        />
      </div>
      <div hidden={tab !== "translate"}>
        <TranslateTab {...props} />
      </div>
      <div hidden={tab !== "seo"}>
        <SeoTab {...props} />
      </div>
      <div hidden={tab !== "suggest"}>
        <SuggestTab {...props} />
      </div>
      <div hidden={tab !== "images"}>
        <ImagesTab {...props} />
      </div>
    </section>
  );
}
