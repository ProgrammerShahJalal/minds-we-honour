import { guests as defaultGuests, type Guest, type GuestStatus } from "@/data/guests";

/** How long a guest still counts as the active upcoming conversation after the start. */
export const ACTIVE_UPCOMING_WINDOW_MS = 60 * 60 * 1000;

export type HeroState =
  | { kind: "upcoming"; guest: Guest }
  | { kind: "latest"; guest: Guest }
  | { kind: "invitation" };

export function parseGuestStart(guest: Guest): number | null {
  if (!guest.startsAt) return null;
  const start = Date.parse(guest.startsAt);
  return Number.isFinite(start) ? start : null;
}

export function isGuestUpcoming(guest: Guest, now: number = Date.now()): boolean {
  if (guest.status !== "Upcoming") return false;

  const start = parseGuestStart(guest);
  if (start === null) return true;

  return start + ACTIVE_UPCOMING_WINDOW_MS > now;
}

export function getEffectiveStatus(
  guest: Guest,
  now: number = Date.now(),
): GuestStatus {
  if (guest.status !== "Upcoming") return guest.status;
  return isGuestUpcoming(guest, now) ? "Upcoming" : "Recorded";
}

export function getUpcomingGuest(
  now: number = Date.now(),
  list: Guest[] = defaultGuests,
): Guest | undefined {
  return list
    .filter((guest) => isGuestUpcoming(guest, now))
    .sort(
      (a, b) =>
        (parseGuestStart(a) ?? Number.POSITIVE_INFINITY) -
        (parseGuestStart(b) ?? Number.POSITIVE_INFINITY),
    )[0];
}

export function getLatestGuest(
  now: number = Date.now(),
  list: Guest[] = defaultGuests,
): Guest | undefined {
  return list
    .filter((guest) => {
      const status = getEffectiveStatus(guest, now);
      return status === "Recorded" || status === "Published";
    })
    .sort(
      (a, b) => (parseGuestStart(b) ?? 0) - (parseGuestStart(a) ?? 0),
    )[0];
}

export function getHeroState(
  now: number = Date.now(),
  list: Guest[] = defaultGuests,
): HeroState {
  const upcoming = getUpcomingGuest(now, list);
  if (upcoming) return { kind: "upcoming", guest: upcoming };

  const latest = getLatestGuest(now, list);
  if (latest) return { kind: "latest", guest: latest };

  return { kind: "invitation" };
}

export function getCityFromLocation(location: string): string {
  const [city] = location.split(",");
  return city?.trim() || location;
}

export type CountdownParts = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  happeningNow: boolean;
};

export function getCountdownParts(
  guest: Guest,
  now: number = Date.now(),
): CountdownParts | null {
  const start = parseGuestStart(guest);
  if (start === null) return null;

  const diff = start - now;

  if (diff <= 0) {
    return now - start < ACTIVE_UPCOMING_WINDOW_MS
      ? { days: 0, hours: 0, minutes: 0, seconds: 0, happeningNow: true }
      : null;
  }

  const totalSeconds = Math.floor(diff / 1_000);

  return {
    days: Math.floor(totalSeconds / (60 * 60 * 24)),
    hours: Math.floor((totalSeconds % (60 * 60 * 24)) / (60 * 60)),
    minutes: Math.floor((totalSeconds % (60 * 60)) / 60),
    seconds: totalSeconds % 60,
    happeningNow: false,
  };
}

export function getCountdownLabel(
  guest: Guest,
  now: number = Date.now(),
): string | null {
  const start = parseGuestStart(guest);
  if (start === null) return null;

  const diff = start - now;

  if (diff <= 0) {
    return now - start < ACTIVE_UPCOMING_WINDOW_MS ? "Happening now" : null;
  }

  const totalSeconds = Math.floor(diff / 1_000);
  const days = Math.floor(totalSeconds / (60 * 60 * 24));
  const hours = Math.floor((totalSeconds % (60 * 60 * 24)) / (60 * 60));
  const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
  const seconds = totalSeconds % 60;

  const unit = (value: number, name: string) =>
    `${value} ${name}${value === 1 ? "" : "s"}`;

  if (days > 0) {
    return `Starts in ${unit(days, "day")} ${unit(hours, "hour")} ${unit(minutes, "minute")} ${unit(seconds, "second")}`;
  }

  if (hours > 0) {
    return `Starts in ${unit(hours, "hour")} ${unit(minutes, "minute")} ${unit(seconds, "second")}`;
  }

  if (minutes > 0) {
    return `Starts in ${unit(minutes, "minute")} ${unit(seconds, "second")}`;
  }

  return `Starts in ${unit(seconds, "second")}`;
}
