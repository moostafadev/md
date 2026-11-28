"use client";

import { useState } from "react";

import { Tabs } from "@/components/custom/tabs";
import type { TabItem } from "@/components/custom/tabs";

import { SETTINGS_CONTENT } from "../content";
import type { SettingsTab, SettingsTabsProps } from "../types";

const content = SETTINGS_CONTENT.tabs;

const ITEMS: TabItem<SettingsTab>[] = [
  { value: "ideas", label: content.ideas },
  { value: "faqs", label: content.faqs },
];

export function SettingsTabs({ ideas, faqs }: SettingsTabsProps) {
  const [tab, setTab] = useState<SettingsTab>("ideas");

  return (
    <>
      <Tabs
        label={content.label}
        items={ITEMS}
        value={tab}
        onChange={setTab}
      />

      <div role="tabpanel" hidden={tab !== "ideas"}>
        {ideas}
      </div>

      <div role="tabpanel" hidden={tab !== "faqs"}>
        {faqs}
      </div>
    </>
  );
}
