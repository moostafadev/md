const listeners = new Set<() => void>();
const initial = new Map<string, string | null>();

function notify() {
  listeners.forEach((listener) => listener());
}

function read(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function subscribeDraft(listener: () => void) {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export function getInitialDraft(key: string) {
  if (!initial.has(key)) initial.set(key, read(key));

  return initial.get(key) ?? null;
}

export function getServerDraft() {
  return null;
}

export function writeDraft(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    return;
  }
}

export function dismissDraft(key: string) {
  initial.set(key, null);
  notify();
}

export function removeDraft(key: string) {
  try {
    localStorage.removeItem(key);
  } catch {
    return;
  }

  dismissDraft(key);
}

export function releaseDraft(key: string) {
  initial.delete(key);
}
