import Image from "next/image";
import { ArrowUpRight, CalendarDays, Clock3, Globe2 } from "lucide-react";
import { anniversaryEvent, getZoomRegistrationUrl } from "@/app/config/anniversary";

export default function AnniversarySection() {
  const registrationUrl = getZoomRegistrationUrl();

  return (
    <section
      id="anniversary"
      aria-labelledby="anniversary-title"
      className="anniversary-section"
      itemScope
      itemType="https://schema.org/Event"
    >
      <meta itemProp="eventAttendanceMode" content="https://schema.org/OnlineEventAttendanceMode" />
      <meta itemProp="isAccessibleForFree" content="true" />
      <div className="anniversary-shell">
        <div className="anniversary-glow anniversary-glow-one" aria-hidden="true" />
        <div className="anniversary-glow anniversary-glow-two" aria-hidden="true" />
        <div className="anniversary-grid">
          <div className="anniversary-copy">
            <div
              className="anniversary-organizer anniversary-reveal"
              itemProp="organizer"
              itemScope
              itemType="https://schema.org/Organization"
            >
              <span className="anniversary-logo">
                <Image
                  src="/tcc_logo.png"
                  alt=""
                  width={96}
                  height={96}
                  className="h-full w-full object-contain"
                />
              </span>
              <span itemProp="name">{anniversaryEvent.organizer}</span>
            </div>

            <p className="anniversary-kicker anniversary-reveal anniversary-delay-one">
              An institutional milestone
            </p>
            <p
              className="anniversary-edition anniversary-reveal anniversary-delay-one"
              itemProp="alternateName"
            >
              {anniversaryEvent.shortTitle}
            </p>
            <h2
              id="anniversary-title"
              className="anniversary-title anniversary-reveal anniversary-delay-two"
              itemProp="name"
            >
              {anniversaryEvent.title}
            </h2>
            <p
              className="anniversary-theme anniversary-reveal anniversary-delay-three"
              itemProp="description"
            >
              {anniversaryEvent.theme}
            </p>

            <div className="anniversary-details anniversary-reveal anniversary-delay-four">
              <div className="anniversary-detail">
                <CalendarDays aria-hidden="true" />
                <time dateTime={anniversaryEvent.dateTime} itemProp="startDate">
                  {anniversaryEvent.date}
                </time>
              </div>
              <div className="anniversary-detail">
                <Clock3 aria-hidden="true" />
                <span>{anniversaryEvent.time}</span>
              </div>
              <div
                className="anniversary-detail"
                itemProp="location"
                itemScope
                itemType="https://schema.org/VirtualLocation"
              >
                <Globe2 aria-hidden="true" />
                <span itemProp="name">{anniversaryEvent.format}</span>
              </div>
            </div>

            <div className="anniversary-action anniversary-reveal anniversary-delay-four">
              {registrationUrl ? (
                <a
                  href={registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="anniversary-register"
                >
                  REGISTER FOR FREE
                  <ArrowUpRight aria-hidden="true" />
                </a>
              ) : (
                <span className="anniversary-register anniversary-register-disabled" role="status">
                  REGISTRATION OPENING SOON
                </span>
              )}
              <p>Reserve your virtual seat.</p>
            </div>
          </div>

          <div className="anniversary-art" aria-hidden="true">
            <div className="anniversary-orbit anniversary-orbit-outer" />
            <div className="anniversary-orbit anniversary-orbit-inner" />
            <div className="anniversary-glass">
              <span className="anniversary-one">1</span>
              <span className="anniversary-glass-caption">ONE YEAR · ONE VISION</span>
            </div>
            <span className="anniversary-spark anniversary-spark-top" />
            <span className="anniversary-spark anniversary-spark-bottom" />
          </div>
        </div>
        <span className="anniversary-index" aria-hidden="true">
          TCC · 2026
        </span>
      </div>
    </section>
  );
}
