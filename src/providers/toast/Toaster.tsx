"use client";

import { AlertCircle, CheckCircle2, Info, Loader2, TriangleAlert, X } from "lucide-react";

import type { Toast } from "./types";

interface ToasterProps {
  toasts: Toast[];
  removeToast: (id: string) => void;
  pauseToast: (id: string) => void;
  resumeToast: (id: string) => void;
}

const config = {
  success: { icon: CheckCircle2, iconClass: "bg-success/10 text-success" },
  error: { icon: AlertCircle, iconClass: "bg-danger/10 text-danger" },
  warning: { icon: TriangleAlert, iconClass: "bg-warning/10 text-warning" },
  info: { icon: Info, iconClass: "bg-info/10 text-info" },
  loading: { icon: Loader2, iconClass: "bg-secondary text-muted-foreground" },
};

export default function Toaster({ toasts, removeToast, pauseToast, resumeToast }: ToasterProps) {
  return (
    <div className="pointer-events-none fixed inset-x-3 top-3 z-9999 flex flex-col gap-3 sm:inset-x-auto sm:inset-e-4 sm:w-full sm:max-w-md md:bottom-4 md:top-auto">
      {toasts.map((toast) => {
        const item = config[toast.type];
        const Icon = item.icon;
        return (
          <div
            key={toast.id}
            role="alert"
            onMouseEnter={() => pauseToast(toast.id)}
            onMouseLeave={() => resumeToast(toast.id)}
            className={`pointer-events-auto relative flex items-start gap-3 overflow-hidden border border-border bg-card p-3 edge-shadow backdrop-blur-md sm:p-4 ${toast.closing ? "translate-x-[120%] opacity-0 transition-all duration-300" : ""}`}
          >
            <div className={`flex size-10 shrink-0 items-center justify-center ${item.iconClass}`}>
              <Icon className={`size-5 ${toast.type === "loading" ? "animate-spin" : ""}`} />
            </div>
            <p className="flex-1 pt-1 text-sm font-semibold leading-6">{toast.message}</p>
            {toast.type !== "loading" && (
              <button type="button" onClick={() => removeToast(toast.id)} aria-label="Close" className="flex size-8 shrink-0 cursor-pointer items-center justify-center text-muted-foreground hover:bg-accent hover:text-accent-foreground">
                <X className="size-4" />
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
