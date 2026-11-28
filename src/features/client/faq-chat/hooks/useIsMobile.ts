"use client";

import { useSyncExternalStore } from "react";

import { FAQ_CHAT_MOBILE_QUERY } from "../constants";

const subscribe = (onChange: () => void) => {
  const query = window.matchMedia(FAQ_CHAT_MOBILE_QUERY);

  query.addEventListener("change", onChange);

  return () => query.removeEventListener("change", onChange);
};

const getSnapshot = () => window.matchMedia(FAQ_CHAT_MOBILE_QUERY).matches;

const getServerSnapshot = () => false;

export function useIsMobile() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
