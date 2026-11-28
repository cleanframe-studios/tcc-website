const officialZoomRegistrationUrl =
  "https://us06web.zoom.us/meeting/register/tU5ItfOLQqWLvv3anQshZA";
const configuredZoomRegistrationUrl =
  process.env.NEXT_PUBLIC_TCC_ANNIVERSARY_ZOOM_URL?.trim();

export function getZoomRegistrationUrl(): string {
  const candidate = configuredZoomRegistrationUrl || officialZoomRegistrationUrl;

  try {
    const url = new URL(candidate);
    const isZoomHost =
      url.hostname === "zoom.us" || url.hostname.endsWith(".zoom.us");

    if (url.protocol === "https:" && isZoomHost && !url.username && !url.password) {
      return url.toString();
    }
  } catch {
    return officialZoomRegistrationUrl;
  }

  return officialZoomRegistrationUrl;
}

export const anniversaryEvent = {
  organizer: "TAX CLINIC CORNER",
  shortTitle: "TCC @ 1",
  title: "1ST ANNIVERSARY CELEBRATION",
  theme: "Building Nigeria's Tax Culture: From Clarity to Compliance",
  date: "Sunday, 13 December 2026",
  dateTime: "2026-12-13T16:00:00+01:00",
  endDateTime: "2026-12-13T18:00:00+01:00",
  time: "4:00 PM WAT",
  format: "Fully Online",
} as const;
