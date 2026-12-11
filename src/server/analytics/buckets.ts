import { ANALYTICS_TIME_ZONE } from "./constants";

const HOUR_MS = 60 * 60 * 1000;

const partsFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: ANALYTICS_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  hourCycle: "h23",
});

export function toBucketKey(date: Date, hourly: boolean) {
  const parts = Object.fromEntries(
    partsFormatter.formatToParts(date).map((part) => [part.type, part.value]),
  );

  const day = `${parts.year}-${parts.month}-${parts.day}`;

  return hourly ? `${day}T${parts.hour}` : day;
}

export function buildBucketKeys(since: Date, until: Date, hourly: boolean) {
  const keys = new Set<string>();

  for (let time = since.getTime(); time <= until.getTime(); time += HOUR_MS) {
    keys.add(toBucketKey(new Date(time), hourly));
  }

  keys.add(toBucketKey(until, hourly));

  return [...keys];
}
