"use client";

import { useEffect, useState } from "react";

type CountdownState =
  | { status: "countdown"; days: number; hours: number; minutes: number; seconds: number }
  | { status: "live" }
  | { status: "ended" };

const units = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hours" },
  { key: "minutes", label: "Minutes" },
  { key: "seconds", label: "Seconds" },
] as const;

function getCountdownState(now: number, startsAt: number, endsAt: number): CountdownState {
  if (now >= endsAt) return { status: "ended" };
  if (now >= startsAt) return { status: "live" };

  const totalSeconds = Math.floor((startsAt - now) / 1000);
  const days = Math.floor(totalSeconds / 86_400);
  const hours = Math.floor((totalSeconds % 86_400) / 3_600);
  const minutes = Math.floor((totalSeconds % 3_600) / 60);
  const seconds = totalSeconds % 60;

  return { status: "countdown", days, hours, minutes, seconds };
}

function formatValue(value: number | undefined): string {
  return String(value ?? "--").padStart(2, "0");
}

export default function AnniversaryCountdown({
  startsAt,
  endsAt,
}: {
  startsAt: string;
  endsAt: string;
}) {
  const [countdown, setCountdown] = useState<CountdownState | null>(null);

  useEffect(() => {
    const startTimestamp = Date.parse(startsAt);
    const endTimestamp = Date.parse(endsAt);
    const updateCountdown = () => {
      setCountdown(getCountdownState(Date.now(), startTimestamp, endTimestamp));
    };

    updateCountdown();
    const intervalId = window.setInterval(updateCountdown, 1000);

    return () => window.clearInterval(intervalId);
  }, [startsAt, endsAt]);

  if (countdown?.status === "live" || countdown?.status === "ended") {
    const statusLabel = countdown.status === "live" ? "LIVE" : "EVENT ENDED";

    return (
      <div className="anniversary-countdown-status" role="status" aria-live="polite">
        {countdown.status === "live" && (
          <span className="anniversary-live-indicator" aria-hidden="true" />
        )}
        {statusLabel}
      </div>
    );
  }

  return (
    <div
      className="anniversary-countdown"
      aria-label={
        countdown
          ? `${countdown.days} days, ${countdown.hours} hours, ${countdown.minutes} minutes, ${countdown.seconds} seconds until the celebration`
          : "Countdown to the anniversary celebration"
      }
    >
      {units.map(({ key, label }) => (
        <div className="anniversary-countdown-unit" key={key} aria-hidden="true">
          <span className="anniversary-countdown-value">
            {formatValue(countdown?.status === "countdown" ? countdown[key] : undefined)}
          </span>
          <span className="anniversary-countdown-label">{label}</span>
        </div>
      ))}
    </div>
  );
}
