"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { Guest } from "@/data/guests";
import { isGuestUpcoming } from "@/lib/hero";

type UpcomingConversationGateProps = {
  guest: Guest;
  children: ReactNode;
};

export function UpcomingConversationGate({
  guest,
  children,
}: UpcomingConversationGateProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setVisible(isGuestUpcoming(guest, Date.now()));
    });

    return () => window.cancelAnimationFrame(frame);
  }, [guest]);

  return visible ? <>{children}</> : null;
}
