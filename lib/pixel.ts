export const PIXEL_ID = "3295087950678910";

declare global {
  interface Window {
    fbq: (...args: unknown[]) => void;
  }
}

export function fbEvent(event: string, params?: Record<string, unknown>) {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    window.fbq("track", event, params);
  }
}
