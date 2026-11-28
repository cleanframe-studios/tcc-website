const configuredZoomRegistrationUrl =
  process.env.NEXT_PUBLIC_TCC_ANNIVERSARY_ZOOM_URL?.trim() ||
  "https://us06web.zoom.us/meeting/register/tU5ItfOLQqWLvv3anQshZA";

export function getZoomRegistrationUrl(): string | null {
  if (!configuredZoomRegistrationUrl) return null;

  try {
    const url = new URL(configuredZoomRegistrationUrl);
    const isZoomHost =
      url.hostname === "zoom.us" || url.hostname.endsWith(".zoom.us");

    if (url.protocol !== "https:" || !isZoomHost || url.username || url.password) {
      return null;
    }

    return url.toString();
  } catch {
    return null;
  }
}

export const anniversaryEvent = {
  organizer: "TAX CLINIC CORNER",
  shortTitle: "TCC @ 1",
  title: "1ST ANNIVERSARY CELEBRATION",
  theme: "Building Nigeria's Tax Culture: From Clarity to Compliance",
  date: "Sunday, 13 December 2026",
  dateTime: "2026-12-13T16:00:00+01:00",
  time: "4:00 PM WAT",
  format: "Fully Online",
} as const;
