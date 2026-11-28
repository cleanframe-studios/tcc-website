import Image from "next/image";
import { CalendarDays, Clock3, Globe2 } from "lucide-react";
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
        {registrationUrl && (
          <a
            href={registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="anniversary-top-banner"
            aria-label="Register for TCC @ 1 on Zoom"
          >
            <Image
              src="/tcc-anniversary-registration.jpg"
              alt=""
              width={1280}
              height={400}
              sizes="100vw"
            />
          </a>
        )}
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
              {!registrationUrl && (
                <span className="anniversary-register anniversary-register-disabled" role="status">
                  REGISTRATION OPENING SOON
                </span>
              )}
              <p>Reserve your virtual seat.</p>
            </div>
          </div>

          <div className="anniversary-art anniversary-reveal anniversary-delay-three">
            <div className="anniversary-flyer-frame">
              <Image
                src="/tcc-anniversary-flyer.jpg"
                alt="TCC @ 1 first anniversary celebration flyer"
                width={3000}
                height={4000}
                sizes="(max-width: 520px) 285px, (max-width: 850px) 320px, 340px"
              />
            </div>
          </div>
        </div>
        <span className="anniversary-index" aria-hidden="true">
          TCC · 2026
        </span>
      </div>
    </section>
  );
}
