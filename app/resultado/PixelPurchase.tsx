"use client";

import { useEffect } from "react";

interface Props {
  eventId: string;
  value: number;
}

export function PixelPurchase({ eventId, value }: Props) {
  useEffect(() => {
    if (typeof window !== "undefined" && typeof window.fbq === "function") {
      window.fbq("track", "Purchase", { value, currency: "MXN" }, { eventID: eventId });
    }
  }, [eventId, value]);
  return null;
}
