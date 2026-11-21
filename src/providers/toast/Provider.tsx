"use client";

import { createContext, lazy, Suspense, useCallback, useContext, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";

import type { Toast, ToastContextValue, ToastOptions, ToastType } from "./types";

const Toaster = lazy(() => import("./Toaster"));
const ToastContext = createContext<ToastContextValue | null>(null);

export default function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const timers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  const removeToast = useCallback((id: string) => {
    if (timers.current[id]) clearTimeout(timers.current[id]);
    setToasts((current) => current.map((toast) => toast.id === id ? { ...toast, closing: true } : toast));
    window.setTimeout(() => setToasts((current) => current.filter((toast) => toast.id !== id)), 300);
  }, []);

  const addToast = useCallback((type: ToastType, message: string, options?: ToastOptions) => {
    const id = crypto.randomUUID();
    const duration = options?.duration ?? 4000;
    setToasts((current) => [...current, { id, type, message, duration, paused: false, closing: false }]);
    if (type !== "loading") {
      timers.current[id] = setTimeout(() => removeToast(id), duration);
    }
  }, [removeToast]);

  const pauseToast = useCallback((id: string) => {
    if (timers.current[id]) clearTimeout(timers.current[id]);
    setToasts((current) => current.map((toast) => toast.id === id ? { ...toast, paused: true } : toast));
  }, []);

  const resumeToast = useCallback((id: string) => {
    setToasts((current) => current.map((toast) => {
      if (toast.id !== id) return toast;
      timers.current[id] = setTimeout(() => removeToast(id), toast.duration ?? 4000);
      return { ...toast, paused: false };
    }));
  }, [removeToast]);

  const toast = useMemo(() => ({
    success: (message: string, options?: ToastOptions) => addToast("success", message, options),
    error: (message: string, options?: ToastOptions) => addToast("error", message, options),
    warning: (message: string, options?: ToastOptions) => addToast("warning", message, options),
    info: (message: string, options?: ToastOptions) => addToast("info", message, options),
    loading: (message: string) => addToast("loading", message),
  }), [addToast]);

  const value = useMemo(() => ({ toast, removeToast, pauseToast, resumeToast }), [toast, removeToast, pauseToast, resumeToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      {toasts.length > 0 && (
        <Suspense fallback={null}>
          <Toaster toasts={toasts} removeToast={removeToast} pauseToast={pauseToast} resumeToast={resumeToast} />
        </Suspense>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used inside ToastProvider");
  return context;
}
