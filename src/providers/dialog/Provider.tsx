"use client";

import { createContext, lazy, Suspense, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";

import type { DialogContextValue, DialogOptions } from "./types";

const Dialog = lazy(() => import("./Dialog"));
const DialogContext = createContext<DialogContextValue | null>(null);

export default function DialogProvider({ children }: { children: ReactNode }) {
  const [dialog, setDialog] = useState<DialogOptions | null>(null);
  const openDialog = useCallback((options: DialogOptions) => setDialog(options), []);
  const closeDialog = useCallback(() => setDialog(null), []);
  const value = useMemo(() => ({ openDialog, closeDialog }), [openDialog, closeDialog]);

  return (
    <DialogContext.Provider value={value}>
      {children}
      {dialog && (
        <Suspense fallback={null}>
          <Dialog {...dialog} onClose={closeDialog} />
        </Suspense>
      )}
    </DialogContext.Provider>
  );
}

export function useDialog() {
  const context = useContext(DialogContext);
  if (!context) throw new Error("useDialog must be used inside DialogProvider");
  return context;
}
