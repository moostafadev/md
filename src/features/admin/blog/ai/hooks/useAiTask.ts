"use client";

import { useCallback, useState, useTransition } from "react";

import { AI_CONTENT } from "../content";
import type { AiResult } from "../types";

export function useAiTask<TInput, TData>(
  action: (input: TInput) => Promise<AiResult<TData>>,
) {
  const [data, setData] = useState<TData | null>(null);
  const [error, setError] = useState<string>();
  const [pending, startTransition] = useTransition();

  const run = useCallback(
    (input: TInput) => {
      setError(undefined);

      startTransition(async () => {
        try {
          const result = await action(input);

          if (result.ok) {
            setData(result.data);
          } else {
            setError(result.message);
          }
        } catch {
          setError(AI_CONTENT.errors.failed);
        }
      });
    },
    [action],
  );

  const reset = useCallback(() => {
    setData(null);
    setError(undefined);
  }, []);

  return { data, error, pending, run, reset };
}
