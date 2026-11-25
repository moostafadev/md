"use client";

import Link from "next/link";
import { ExternalLink, Lightbulb, Plus, Search, Trash2 } from "lucide-react";
import { useState, useTransition } from "react";

import { Button } from "@/components/custom/button";
import { Card } from "@/components/custom/card";

import { refreshIdeasAction, saveAuthorStyleAction } from "../actions";
import { TREND_IDEAS_CONTENT } from "../content";
import type { AuthorStyleValues, IdeaItem } from "../types";

type IdeasWorkspaceProps = {
  initialIdeas: IdeaItem[];
  initialStyle: AuthorStyleValues;
};

export function IdeasWorkspace({
  initialIdeas,
  initialStyle,
}: IdeasWorkspaceProps) {
  const content = TREND_IDEAS_CONTENT;
  const [ideas, setIdeas] = useState(initialIdeas);
  const [searchFocus, setSearchFocus] = useState("");
  const [style, setStyle] = useState(initialStyle.style);
  const [samples, setSamples] = useState(initialStyle.samples);
  const [researchError, setResearchError] = useState("");
  const [researchMessage, setResearchMessage] = useState("");
  const [styleError, setStyleError] = useState("");
  const [styleMessage, setStyleMessage] = useState("");
  const [researchPending, startResearch] = useTransition();
  const [savePending, startSave] = useTransition();

  const handleResearch = () => {
    setResearchError("");
    setResearchMessage("");

    startResearch(async () => {
      const result = await refreshIdeasAction(searchFocus);

      if (!result.ok) {
        setResearchError(result.message);
        return;
      }

      setIdeas(result.data.ideas);
      setResearchMessage(
        result.data.cached
          ? content.researchCached
          : content.researchSuccess.replace(
              "{count}",
              String(result.data.count),
            ),
      );
    });
  };

  const handleSaveStyle = () => {
    setStyleError("");
    setStyleMessage("");

    startSave(async () => {
      const result = await saveAuthorStyleAction({ style, samples });

      if (!result.ok) {
        setStyleError(result.message);
        return;
      }

      setStyle(result.data.style);
      setSamples(result.data.samples);
      setStyleMessage(content.authorStyle.saved);
    });
  };

  const addSample = () => {
    if (samples.length >= 3) {
      setStyleError(content.authorStyle.sampleLimit);
      return;
    }

    setSamples((current) => [...current, ""]);
  };

  return (
    <div className="flex flex-col gap-5">
      <Card className="flex flex-col gap-4 p-4 md:p-6">
        <div className="flex flex-col gap-2">
          <h2 className="flex items-center gap-2 text-base font-semibold text-primary">
            <Search aria-hidden="true" className="size-5" />
            {content.title}
          </h2>
          <p className="text-sm leading-7 text-muted-foreground">
            {content.researchNote}
          </p>
        </div>

        <label className="flex flex-col gap-2 text-sm font-medium">
          {content.searchFocus}
          <textarea
            value={searchFocus}
            maxLength={200}
            disabled={researchPending}
            onChange={(event) => setSearchFocus(event.target.value)}
            placeholder={content.searchFocusPlaceholder}
            rows={2}
            className="min-h-20 w-full resize-y border-2 border-border bg-background px-3 py-2 leading-7 outline-none transition-colors placeholder:text-muted-foreground focus:border-primary disabled:opacity-60"
          />
          <span className="font-normal leading-6 text-muted-foreground">
            {content.searchFocusHint}
          </span>
        </label>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            type="button"
            color="MAIN"
            shadow
            loading={researchPending}
            disabled={researchPending}
            onClick={handleResearch}
          >
            {researchPending ? content.researching : content.research}
          </Button>
          {researchPending && (
            <span role="status" className="text-sm text-muted-foreground">
              {content.researching}
            </span>
          )}
        </div>

        {researchError && (
          <p role="alert" className="text-sm font-medium text-danger">
            {researchError}
          </p>
        )}
        {researchMessage && (
          <p role="status" className="text-sm font-medium text-success">
            {researchMessage}
          </p>
        )}
      </Card>

      <Card className="flex flex-col gap-4 p-4 md:p-6">
        <div className="flex flex-col gap-1">
          <h2 className="text-base font-semibold text-primary">
            {content.authorStyle.title}
          </h2>
          <p className="text-sm leading-7 text-muted-foreground">
            {content.authorStyle.description}
          </p>
        </div>

        <label className="flex flex-col gap-2 text-sm font-medium">
          {content.authorStyle.style}
          <textarea
            value={style}
            maxLength={1500}
            onChange={(event) => setStyle(event.target.value)}
            placeholder={content.authorStyle.stylePlaceholder}
            rows={4}
            className="min-h-28 w-full resize-y border-2 border-border bg-background px-3 py-2 leading-7 outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
          />
        </label>

        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium">{content.authorStyle.samples}</p>
          {samples.map((sample, index) => (
            <div key={index} className="flex flex-col gap-2">
              <textarea
                value={sample}
                maxLength={3000}
                onChange={(event) => {
                  const value = event.target.value;

                  setSamples((current) =>
                    current.map((item, itemIndex) =>
                      itemIndex === index ? value : item,
                    ),
                  );
                }}
                placeholder={content.authorStyle.samplePlaceholder}
                rows={4}
                className="min-h-28 w-full resize-y border-2 border-border bg-background px-3 py-2 leading-7 outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
              />
              <Button
                type="button"
                variant="outline"
                color="DANGER"
                size="sm"
                onClick={() =>
                  setSamples((current) =>
                    current.filter((_, itemIndex) => itemIndex !== index),
                  )
                }
                className="self-start"
              >
                <Trash2 aria-hidden="true" className="size-4" />
                {content.authorStyle.removeSample}
              </Button>
            </div>
          ))}
          <Button
            type="button"
            variant="outline"
            color="NEUTRAL"
            size="sm"
            disabled={samples.length >= 3}
            onClick={addSample}
            className="self-start"
          >
            <Plus aria-hidden="true" className="size-4" />
            {content.authorStyle.addSample}
          </Button>
        </div>

        {styleError && (
          <p role="alert" className="text-sm font-medium text-danger">
            {styleError}
          </p>
        )}
        {styleMessage && (
          <p role="status" className="text-sm font-medium text-success">
            {styleMessage}
          </p>
        )}

        <div className="flex pb-1.5 pe-1.5">
          <Button
            type="button"
            color="MAIN"
            shadow
            loading={savePending}
            onClick={handleSaveStyle}
          >
            {savePending
              ? content.authorStyle.saving
              : content.authorStyle.save}
          </Button>
        </div>
      </Card>

      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold text-primary">{content.ideas}</h2>
        {ideas.length === 0 ? (
          <Card className="flex flex-col items-center gap-2 px-4 py-10 text-center">
            <Lightbulb
              aria-hidden="true"
              className="size-8 text-muted-foreground"
            />
            <h3 className="font-semibold">{content.emptyTitle}</h3>
            <p className="text-sm text-muted-foreground">
              {content.emptyDescription}
            </p>
          </Card>
        ) : (
          <div className="grid gap-4 xl:grid-cols-2">
            {ideas.map((idea) => (
              <Card key={idea.id} className="flex flex-col gap-4 p-4 md:p-5">
                <div className="flex flex-col gap-3">
                  <h3 dir="auto" className="text-lg font-semibold leading-8">
                    {idea.title || idea.url}
                  </h3>
                  <p
                    dir="auto"
                    className="whitespace-pre-wrap text-sm leading-7"
                  >
                    {idea.content}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
                  {idea.score !== null && (
                    <span className="text-xs text-muted-foreground">
                      {content.score}: {idea.score}
                    </span>
                  )}
                  <a
                    href={idea.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex max-w-full items-center gap-1 text-xs text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
                  >
                    <span className="truncate">{idea.url}</span>
                    <ExternalLink
                      aria-hidden="true"
                      className="size-3 shrink-0"
                    />
                  </a>
                </div>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                  <time
                    dateTime={idea.createdAt}
                    className="text-xs text-muted-foreground"
                  >
                    {new Intl.DateTimeFormat("ar-EG", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    }).format(new Date(idea.createdAt))}
                  </time>
                  <Link
                    href={`/admin/blog/new?ideaId=${encodeURIComponent(idea.id)}`}
                    className="inline-flex items-center gap-2 bg-primary px-3 py-2 text-sm font-medium text-primary-foreground edge-shadow hover:bg-primary/90"
                  >
                    {content.generate}
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
