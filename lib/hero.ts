import { guests as defaultGuests, type Guest, type GuestStatus } from "@/data/guests";

/** How long a guest still counts as the active upcoming conversation after the start. */
export const ACTIVE_UPCOMING_WINDOW_MS = 60 * 60 * 1000;

export type HeroState =
  | { kind: "upcoming"; guest: Guest }
  | { kind: "latest"; guest: Guest }
  | { kind: "invitation" };

export function parseGuestStart(guest: Guest): number | null {
  const start = Date.parse(guest.startsAt);
  return Number.isFinite(start) ? start : null;
}

export function isGuestUpcoming(guest: Guest, now: number = Date.now()): boolean {
  if (guest.status !== "Upcoming") return false;

  const start = parseGuestStart(guest);
  if (start === null) return false;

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

  const totalMinutes = Math.ceil(diff / 60_000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;

  if (days > 0) {
    const dayLabel = `${days} ${days === 1 ? "day" : "days"}`;
    if (hours > 0) {
      return `Starts in ${dayLabel} ${hours} ${hours === 1 ? "hour" : "hours"}`;
    }
    return `Starts in ${dayLabel}`;
  }

  if (hours > 0) {
    const hourLabel = `${hours} ${hours === 1 ? "hour" : "hours"}`;
    if (minutes > 0) {
      return `Starts in ${hourLabel} ${minutes} ${minutes === 1 ? "minute" : "minutes"}`;
    }
    return `Starts in ${hourLabel}`;
  }

  return `Starts in ${minutes} ${minutes === 1 ? "minute" : "minutes"}`;
}
