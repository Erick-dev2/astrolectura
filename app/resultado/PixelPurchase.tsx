"use client";

import { useEffect } from "react";

export function PixelPurchase() {
  useEffect(() => {
    if (typeof window !== "undefined" && typeof window.fbq === "function") {
      window.fbq("track", "Purchase", { value: 20, currency: "MXN" });
    }
  }, []);
  return null;
}
