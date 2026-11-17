"use client";

import Image from "next/image";
import { Search } from "lucide-react";
import { useState } from "react";

type Speaker = {
  name: string;
  title: string;
  role: string;
  image: string;
};

export default function SpeakerGallery({ speakers }: { speakers: Speaker[] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const filteredSpeakers = speakers.filter((speaker) =>
    [speaker.name, speaker.title, speaker.role].some((value) =>
      value.toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  return (
    <section className="tcc-canvas border-b border-slate-200/60 py-20">
      <div className="mx-auto mb-12 flex max-w-6xl flex-col items-center justify-between gap-6 px-6 scroll-fade md:flex-row">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 md:text-3xl">
            Our Distinguished Speakers
          </h2>
          <p className="mt-1 text-slate-500">
            Industry leaders who have shared their expertise at TCC
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
            <Search className="h-4 w-4" />
          </span>
          <input
            type="text"
            aria-label="Search speakers by name, title, or organization"
            placeholder="Search speakers or roles..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            className="w-full rounded-full border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-800 shadow-sm transition-colors placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
          />
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6">
        {filteredSpeakers.length === 0 ? (
          <div className="py-16 text-center font-medium text-slate-500">
            No speakers found matching &quot;{searchQuery}&quot;.
          </div>
        ) : (
          <div
            aria-label="Distinguished speakers"
            className="flex gap-6 overflow-x-auto pb-6 pt-2 scroll-smooth scrollbar-thin focus-visible:outline-2 focus-visible:outline-amber-500 focus-visible:outline-offset-4"
            role="region"
            tabIndex={0}
          >
            {filteredSpeakers.map((speaker, index) => (
              <article
                key={`${speaker.name}-${index}`}
                className="tcc-card-interactive tcc-card-reveal flex w-72 shrink-0 flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-md hover:shadow-xl"
              >
                <div className="relative h-72 w-full overflow-hidden bg-slate-100">
                  <Image
                    src={speaker.image}
                    alt={speaker.name}
                    fill
                    sizes="288px"
                    className="object-cover"
                  />
                </div>
                <div className="flex grow flex-col justify-between bg-white p-5 text-center">
                  <h3 className="text-base font-extrabold leading-snug text-slate-900">
                    {speaker.name}
                  </h3>
                  <div className="mt-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                      {speaker.title}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-slate-500">
                      {speaker.role}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
