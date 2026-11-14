"use client";

import Image from "next/image";
import { Search, X } from "lucide-react";
import { useState } from "react";

type Speaker = {
  name: string;
  title: string;
  role: string;
  image: string;
};

export default function SpeakerGallery({ speakers }: { speakers: Speaker[] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase();
  const filteredSpeakers = speakers.filter((speaker) =>
    [speaker.name, speaker.title, speaker.role].some((value) =>
      value.toLocaleLowerCase().includes(normalizedQuery)
    )
  );
  const visibleSpeakers =
    showAll || normalizedQuery ? filteredSpeakers : filteredSpeakers.slice(0, 6);

  return (
    <section
      id="speakers"
      className="home-speakers-section"
      aria-labelledby="speakers-title"
    >
      <div className="home-speakers-heading">
        <div>
          <p className="home-kicker">People & perspectives</p>
          <h2 id="speakers-title">Voices in the TCC conversation.</h2>
          <p>
            Meet some of the educators and institutional contributors featured
            in TCC sessions.
          </p>
        </div>
        <label className="speaker-search">
          <Search aria-hidden="true" size={18} />
          <span className="sr-only">
            Search speakers by name, title or organisation
          </span>
          <input
            type="search"
            placeholder="Search the directory"
            value={searchQuery}
            onChange={(event) => {
              setSearchQuery(event.target.value);
              setShowAll(false);
            }}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear speaker search"
            >
              <X aria-hidden="true" size={16} />
            </button>
          )}
        </label>
      </div>

      {visibleSpeakers.length === 0 ? (
        <p className="speaker-empty-state" role="status">
          No speakers match “{searchQuery}”.
        </p>
      ) : (
        <div className="speaker-grid" aria-live="polite">
          {visibleSpeakers.map((speaker) => (
            <article key={speaker.name} className="speaker-card">
              <div className="speaker-card-image">
                <Image
                  src={speaker.image}
                  alt={speaker.name}
                  fill
                  sizes="(max-width: 640px) 88vw, (max-width: 1024px) 44vw, 30vw"
                  className="object-cover"
                />
              </div>
              <div className="speaker-card-copy">
                <h3>{speaker.name}</h3>
                <p>{speaker.title}</p>
                <span>{speaker.role}</span>
              </div>
            </article>
          ))}
        </div>
      )}

      {!normalizedQuery &&
        filteredSpeakers.length > 6 &&
        !showAll && (
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="speaker-directory-toggle"
          >
            View all {filteredSpeakers.length} contributors
          </button>
        )}
      {showAll && !normalizedQuery && (
        <button
          type="button"
          onClick={() => setShowAll(false)}
          className="speaker-directory-toggle"
        >
          Show fewer contributors
        </button>
      )}
    </section>
  );
}
