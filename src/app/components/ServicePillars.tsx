"use client";

import { useState } from "react";
import {
  ChevronDown,
  FileText,
  Heart,
  MessageSquare,
  Mic,
  Presentation,
} from "lucide-react";
import { servicePillars } from "@/app/config/services";

const icons = {
  events: Presentation,
  broadcasts: Mic,
  publications: FileText,
  community: MessageSquare,
  outreach: Heart,
};

export default function ServicePillars({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [openPillar, setOpenPillar] = useState<string | null>(null);

  return (
    <ol className={compact ? "service-preview-list" : "service-pillar-list"}>
      {servicePillars.map((pillar) => {
        const Icon = icons[pillar.icon];
        const isOpen = openPillar === pillar.id;
        const panelId = `service-detail-${pillar.id}`;

        return (
          <li key={pillar.id} className="service-pillar">
            <div className="service-pillar-heading">
              <span className="service-pillar-number">{pillar.number}</span>
              <Icon aria-hidden="true" className="service-pillar-icon" size={22} />
              <h3>{pillar.title}</h3>
            </div>
            {!compact && <p className="service-pillar-summary">{pillar.summary}</p>}
            {!compact && (
              <>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() =>
                    setOpenPillar(isOpen ? null : pillar.id)
                  }
                  className="service-pillar-toggle"
                >
                  {isOpen ? "Close details" : "Explore this pillar"}
                  <ChevronDown
                    aria-hidden="true"
                    className={isOpen ? "rotate-180" : ""}
                    size={17}
                  />
                </button>
                <div
                  id={panelId}
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                  data-open={isOpen}
                  className="service-pillar-disclosure"
                >
                  <div>
                    <p>{pillar.detail}</p>
                  </div>
                </div>
              </>
            )}
          </li>
        );
      })}
    </ol>
  );
}
