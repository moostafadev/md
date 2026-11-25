"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { useFormContext, useWatch } from "react-hook-form";

import { Button } from "@/components/custom/button";
import type { Block } from "@/shared/blog/blocks";
import { formatTemplate } from "@/shared/i18n/template";
import { useToast } from "@/providers/toast";

import { BLOG_TOOLS_CONTENT } from "../tools/content";
import type { PostFormValues } from "../types";
import { AUTOSAVE_DELAY } from "./constants";
import {
  formatDraftTime,
  parseDraft,
  serializeDraft,
  toDraftValues,
} from "./lib";
import {
  dismissDraft,
  getInitialDraft,
  getServerDraft,
  releaseDraft,
  removeDraft,
  subscribeDraft,
  writeDraft,
} from "./store";

type DraftAutosaveProps = {
  draftKey: string;
  contentAr: Block[];
  contentEn: Block[];
  onRestore: (contentAr: Block[], contentEn: Block[]) => void;
};

export function DraftAutosave({
  draftKey,
  contentAr,
  contentEn,
  onRestore,
}: DraftAutosaveProps) {
  const content = BLOG_TOOLS_CONTENT.draft;
  const { toast } = useToast();
  const { control, reset } = useFormContext<PostFormValues>();
  const watched = useWatch({ control });
  const baseline = useRef<string | null>(null);
  const [savedAt, setSavedAt] = useState<number | null>(null);

  const raw = useSyncExternalStore(
    subscribeDraft,
    () => getInitialDraft(draftKey),
    getServerDraft,
  );
  const draft = useMemo(() => parseDraft(raw), [raw]);

  const values = toDraftValues(watched as Partial<PostFormValues>);
  const signature = JSON.stringify({ values, contentAr, contentEn });

  useEffect(() => {
    if (baseline.current === null) {
      baseline.current = signature;
      return;
    }

    if (signature === baseline.current) return;

    const timer = window.setTimeout(() => {
      writeDraft(draftKey, serializeDraft(values, contentAr, contentEn));
      setSavedAt(Date.now());
    }, AUTOSAVE_DELAY);

    return () => window.clearTimeout(timer);
  }, [signature, draftKey, values, contentAr, contentEn]);

  useEffect(() => () => releaseDraft(draftKey), [draftKey]);

  const handleRestore = () => {
    if (!draft) return;

    reset(draft.values);
    onRestore(draft.contentAr, draft.contentEn);
    dismissDraft(draftKey);
    toast.success(content.restored);
  };

  const handleDiscard = () => removeDraft(draftKey);

  return (
    <>
      {draft && (
        <div
          role="status"
          className="flex flex-wrap items-center justify-between gap-3 border-2 border-warning/40 bg-warning/10 p-3 text-sm"
        >
          <p className="font-medium text-foreground">
            {formatTemplate(content.found, {
              date: formatDraftTime(draft.savedAt),
            })}
          </p>

          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              size="sm"
              color="MAIN"
              onClick={handleRestore}
            >
              {content.restore}
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              color="NEUTRAL"
              onClick={handleDiscard}
            >
              {content.discard}
            </Button>
          </div>
        </div>
      )}

      {savedAt !== null && (
        <p aria-live="polite" className="text-xs text-muted-foreground">
          {formatTemplate(content.saved, { date: formatDraftTime(savedAt) })}
        </p>
      )}
    </>
  );
}
