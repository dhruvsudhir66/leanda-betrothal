"use client";

import Image from "next/image";

import { MapPin, Clock, CalendarDays, ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/ui/reveal";
import { wedding } from "@/config/wedding";

type EventCardProps = {
  number: string;
  title: string;
  venue: string;
  address: string;
  time?: string;
  date: string;
  mapUrl: string;
};

const weddingColors = [
  {
    name: "Butter Yellow",
    hex: "#F7E7A7",
  },
  {
    name: "Sage Green",
    hex: "#8B9F7B",
  },
  {
    name: "Olive Green",
    hex: "#596B4D",
  },
  {
    name: "Ivory White",
    hex: "#F8F5EB",
  },
];

function EventCard({
  number,
  title,
  venue,
  address,
  time,
  date,
  mapUrl,
}: EventCardProps) {
  return (
    <Reveal className="h-full">
      <article className="group relative flex h-full flex-col items-center bg-[#FFFDF7] px-6 py-9 text-center shadow-[0_5px_24px_rgba(65,67,49,0.045)] sm:px-9 sm:py-11">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[8px] border border-[#B5A36D]/30"
        />

        <p className="font-display text-sm italic tracking-wider text-[#B5A36D]">
          {number}
        </p>

        <h3 className="mt-4 font-display text-3xl leading-tight text-[#596B4D] sm:text-4xl">
          {title}
        </h3>

        <div className="my-5 flex items-center gap-2">
          <span className="h-px w-7 bg-[#B5A36D]/50" />
          <span className="text-[10px] text-[#B5A36D]">✧</span>
          <span className="h-px w-7 bg-[#B5A36D]/50" />
        </div>

        <p className="font-display text-xl text-[#33372D] sm:text-2xl">
          {venue}
        </p>

        <p className="mt-1 text-xs text-[#77796E]">{address}</p>

        {/* Date and time */}
        <div className="mt-7 flex w-full max-w-[270px] items-center justify-center border-y border-[#B5A36D]/20 py-4">
          {time && (
            <>
              <div className="flex flex-1 flex-col items-center gap-2">
                <Clock size={14} strokeWidth={1.4} className="text-[#8B9F7B]" />
                <span className="font-italiana text-[11px] text-[#596B4D]">
                  {time}
                </span>
              </div>

              <span className="h-7 w-px bg-[#B5A36D]/25" />
            </>
          )}

          <div className="flex flex-1 flex-col items-center gap-2">
            <CalendarDays
              size={14}
              strokeWidth={1.4}
              className="text-[#8B9F7B]"
            />
            <span className="font-italiana text-[11px] text-[#596B4D]">
              {date}
            </span>
          </div>
        </div>

        {/* Map link */}
        <a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-flex items-center gap-2 pt-6 font-italiana text-[10px] tracking-[.16em] text-[#596B4D] transition-colors hover:text-[#B5A36D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#596B4D]"
        >
          <MapPin size={13} strokeWidth={1.4} />
          LOCATION
          <ArrowUpRight size={12} />
        </a>
      </article>
    </Reveal>
  );
}

export function Events() {
  const date = wedding.dateLabel;

  return (
    <section
      id="events"
      className="relative isolate overflow-hidden bg-[#F8F5EB] px-5 py-20 text-[#33372D] sm:px-8 sm:py-28"
    >
      {/* Watercolor florals - left side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 top-[8%] z-0 w-[155px] opacity-[0.16] mix-blend-multiply sm:-left-10 sm:top-[5%] sm:w-[230px] lg:w-[275px]"
      >
        <Image
          src="/images/decorations/florals.webp"
          alt=""
          width={736}
          height={1104}
          className="h-auto w-full"
        />
      </div>

      {/* Light botanical detail - upper right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-5 top-[3%] z-0 w-[115px] rotate-12 opacity-[0.13] mix-blend-multiply sm:right-0 sm:w-[170px] lg:w-[200px]"
      >
        <Image
          src="/images/decorations/botanical.webp"
          alt=""
          width={736}
          height={736}
          className="h-auto w-full"
        />
      </div>

      {/* Watercolor leaves - lower right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 bottom-0 z-0 w-[145px] -rotate-12 opacity-[0.12] mix-blend-multiply sm:-right-5 sm:w-[210px] lg:w-[245px]"
      >
        <Image
          src="/images/decorations/leaves.webp"
          alt=""
          width={736}
          height={1104}
          className="h-auto w-full"
        />
      </div>

      {/* Small butterfly accent - lower left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[8%] left-[12%] z-0 w-[55px] opacity-[0.12] mix-blend-multiply sm:left-[18%] sm:w-[75px]"
      >
        <Image
          src="/images/decorations/butterfly.webp"
          alt=""
          width={736}
          height={736}
          className="h-auto w-full"
        />
      </div>

      <div className="section-shell relative z-10">
        {/* Heading */}
        <Reveal className="mb-10 text-center sm:mb-14">
          <p className="font-italiana text-[10px] tracking-[.3em] text-[#8B9F7B]">
            JOIN US
          </p>

          <h2 className="mt-3 font-display text-4xl text-[#596B4D] sm:text-5xl">
            The celebrations
          </h2>

          <div className="mx-auto mt-5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#B5A36D]/50" />
            <span className="text-[10px] text-[#B5A36D]">✧</span>
            <span className="h-px w-8 bg-[#B5A36D]/50" />
          </div>
        </Reveal>

        {/* Event cards */}
        <div className="mx-auto grid max-w-[790px] items-stretch gap-6 md:grid-cols-2 md:gap-8">
          <EventCard
            number="01"
            title="Betrothal Ceremony"
            venue="St. Francis Assisi Church"
            address="Thuruthipuram"
            time="4:00 PM"
            date={date}
            mapUrl="https://www.google.com/maps/search/?api=1&query=St+Assisi+Church%2C+Thuruthipuram%2C+Kerala"
          />

          <EventCard
            number="02"
            title="Reception"
            venue="Samudra"
            address="Kotta Kottapuram, Kodungallur"
            time="6:00 PM"
            date={date}
            mapUrl="https://www.google.com/maps/search/?api=1&query=Samudra%2C+Kotta+Kottpuram%2C+Kodungallur%2C+Kerala"
          />
        </div>

        {/* Wedding colour palette */}
        <Reveal delay={0.12} className="mt-12 text-center sm:mt-16">
          <p className="font-italiana text-[9px] tracking-[.26em] text-[#8B9F7B]">
            THE COLORS FOR THE BIG DAY
          </p>

          <div className="mx-auto mt-5 flex max-w-[280px] items-center justify-center gap-7 sm:gap-10">
            {weddingColors.map((color) => (
              <div
                key={color.name}
                className="flex flex-col items-center gap-2"
              >
                <div
                  className="h-9 w-9 rounded-full border border-[#B5A36D]/25 shadow-[0_2px_7px_rgba(65,67,49,0.06)] sm:h-11 sm:w-11"
                  style={{ backgroundColor: color.hex }}
                  aria-label={`${color.name}, ${color.hex}`}
                  title={`${color.name}: ${color.hex}`}
                />

                <span className="font-italiana text-[8px] tracking-[.08em] text-[#77796E] sm:text-[9px]">
                  {color.name.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
