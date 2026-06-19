"use client";

import { useEffect } from "react";

interface Props {
  eventId: string;
}

export function PixelPurchase({ eventId }: Props) {
  useEffect(() => {
    if (typeof window !== "undefined" && typeof window.fbq === "function") {
      window.fbq("track", "Purchase", { value: 20, currency: "MXN" }, { eventID: eventId });
    }
  }, [eventId]);
  return null;
}
