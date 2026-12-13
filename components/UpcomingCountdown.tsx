"use client";

import { useEffect, useState } from "react";
import type { Guest } from "@/data/guests";
import { getCountdownLabel } from "@/lib/hero";

export function UpcomingCountdown({
  guest,
  initialNow,
}: {
  guest: Guest;
  initialNow: number;
}) {
  const [now, setNow] = useState(initialNow);

  useEffect(() => {
    const update = () => setNow(Date.now());
    update();
    const interval = window.setInterval(update, 1_000);
    return () => window.clearInterval(interval);
  }, []);

  return <>{getCountdownLabel(guest, now) ?? guest.status}</>;
}
