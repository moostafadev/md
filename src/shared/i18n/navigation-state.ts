import { useSyncExternalStore } from "react";

let navigating = false;
const listeners = new Set<() => void>();

export function setNavigating(value: boolean) {
  if (navigating === value) return;
  navigating = value;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useIsNavigating() {
  return useSyncExternalStore(
    subscribe,
    () => navigating,
    () => false,
  );
}
