"use client";

import Link from "next/link";
import { ExternalLink, Lightbulb, Plus, Search, Trash2 } from "lucide-react";
import { useState, useTransition } from "react";

import { Button, getButtonClassName } from "@/components/custom/button";
import { Card } from "@/components/custom/card";

import { AreaField } from "../../builder/fields";
import { refreshIdeasAction, saveAuthorStyleAction } from "../actions";
import { TREND_IDEAS_CONTENT } from "../content";
import type { AuthorStyleValues, IdeaItem } from "../types";

type IdeasWorkspaceProps = {
  initialIdeas: IdeaItem[];
  initialStyle: AuthorStyleValues;
};

const dateFormatter = new Intl.DateTimeFormat(TREND_IDEAS_CONTENT.time.ar, {
  dateStyle: "medium",
  timeStyle: "short",
});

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
    <div className="flex min-w-0 flex-col gap-4 md:gap-5">
      <Card className="flex min-w-0 flex-col gap-4 p-4 md:p-6">
        <div className="flex flex-col gap-2">
          <h2 className="flex items-center gap-2 text-base font-semibold text-primary">
            <Search aria-hidden="true" className="size-5 shrink-0" />
            {content.title}
          </h2>
          <p className="text-sm leading-7 text-muted-foreground">
            {content.researchNote}
          </p>
        </div>

        <AreaField
          label={content.searchFocus}
          hint={content.searchFocusHint}
          value={searchFocus}
          maxLength={200}
          disabled={researchPending}
          placeholder={content.searchFocusPlaceholder}
          className="min-h-20"
          onChange={setSearchFocus}
        />

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="pb-1.5 pe-1.5">
            <Button
              type="button"
              color="MAIN"
              shadow
              loading={researchPending}
              onClick={handleResearch}
              className="w-full sm:w-auto"
            >
              {content.research}
            </Button>
          </div>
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

      <Card className="flex min-w-0 flex-col gap-4 p-4 md:p-6">
        <div className="flex flex-col gap-1">
          <h2 className="text-base font-semibold text-primary">
            {content.authorStyle.title}
          </h2>
          <p className="text-sm leading-7 text-muted-foreground">
            {content.authorStyle.description}
          </p>
        </div>

        <AreaField
          label={content.authorStyle.style}
          value={style}
          maxLength={1500}
          placeholder={content.authorStyle.stylePlaceholder}
          className="min-h-28"
          onChange={setStyle}
        />

        <div className="flex flex-col gap-3">
          <p className="text-sm font-medium">{content.authorStyle.samples}</p>

          {samples.map((sample, index) => (
            <div key={index} className="flex flex-col gap-2">
              <AreaField
                aria-label={`${content.authorStyle.samples} ${index + 1}`}
                value={sample}
                maxLength={3000}
                placeholder={content.authorStyle.samplePlaceholder}
                className="min-h-28"
                onChange={(value) =>
                  setSamples((current) =>
                    current.map((item, itemIndex) =>
                      itemIndex === index ? value : item,
                    ),
                  )
                }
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
                className="w-full sm:w-fit"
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
            className="w-full sm:w-fit"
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

        <div className="pb-1.5 pe-1.5">
          <Button
            type="button"
            color="MAIN"
            shadow
            loading={savePending}
            onClick={handleSaveStyle}
            className="w-full sm:w-auto"
          >
            {content.authorStyle.save}
          </Button>
        </div>
      </Card>

      <section className="flex min-w-0 flex-col gap-3 md:gap-4">
        <h2 className="text-lg font-semibold text-primary">{content.ideas}</h2>

        {ideas.length === 0 ? (
          <Card className="flex flex-col items-center gap-2 px-4 py-10 text-center">
            <Lightbulb
              aria-hidden="true"
              className="size-8 text-muted-foreground"
            />
            <h3 className="font-semibold">{content.emptyTitle}</h3>
            <p className="text-sm leading-7 text-muted-foreground">
              {content.emptyDescription}
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-3 md:gap-4 xl:grid-cols-2">
            {ideas.map((idea) => (
              <Card
                key={idea.id}
                as="article"
                className="flex min-w-0 flex-col gap-4 p-4 md:p-5"
              >
                <div className="flex min-w-0 flex-col gap-3">
                  <h3
                    dir="auto"
                    className="wrap-break-word text-lg font-semibold leading-8"
                  >
                    {idea.title}
                  </h3>
                  <p
                    dir="auto"
                    className="wrap-break-word whitespace-pre-wrap text-sm leading-7 text-muted-foreground"
                  >
                    {idea.content}
                  </p>
                </div>

                {idea.sources.length > 0 && (
                  <div className="flex min-w-0 flex-col gap-2 border-t border-border pt-3">
                    <p className="text-xs font-semibold text-primary">
                      {content.sources}
                    </p>
                    <ul className="flex min-w-0 flex-col gap-1.5">
                      {idea.sources.map((source) => (
                        <li key={source.url} className="min-w-0">
                          <a
                            href={source.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex min-w-0 items-start gap-1.5 text-xs leading-6 text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
                          >
                            <ExternalLink
                              aria-hidden="true"
                              className="mt-1.5 size-3 shrink-0"
                            />
                            <span
                              dir="auto"
                              className="min-w-0 wrap-break-word"
                            >
                              {source.title || source.url}
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-auto flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <time
                    dateTime={idea.createdAt}
                    className="text-xs text-muted-foreground"
                  >
                    {dateFormatter.format(new Date(idea.createdAt))}
                  </time>
                  <div className="pb-1.5 pe-1.5">
                    <Link
                      href={`/admin/blog/new?ideaId=${encodeURIComponent(idea.id)}`}
                      className={getButtonClassName({
                        color: "MAIN",
                        size: "sm",
                        shadow: true,
                        className: "w-full sm:w-auto",
                      })}
                    >
                      {content.generate}
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
