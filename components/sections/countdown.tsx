
'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { CalendarPlus } from 'lucide-react';

import { Reveal } from '@/components/ui/reveal';
import { useCountdown } from '@/hooks/use-countdown';
import { wedding } from '@/config/wedding';

const fallingLeaves = [
  {
    left: '8%',
    delay: 0,
    duration: 13,
    distance: 190,
    rotation: 35,
    size: 'w-[35px] sm:w-[48px]',
  },
  {
    left: '25%',
    delay: 4,
    duration: 16,
    distance: 230,
    rotation: -45,
    size: 'w-[28px] sm:w-[40px]',
  },
  {
    left: '72%',
    delay: 2,
    duration: 14,
    distance: 210,
    rotation: 55,
    size: 'w-[32px] sm:w-[44px]',
  },
  {
    left: '91%',
    delay: 6,
    duration: 17,
    distance: 250,
    rotation: -35,
    size: 'w-[38px] sm:w-[50px]',
  },
];

function escapeICS(value: string) {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\n/g, '\\n');
}

function formatICSDate(date: Date) {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

async function addToCalendar() {
  const startDate = new Date(wedding.dateISO);

  if (Number.isNaN(startDate.getTime())) {
    console.error('Invalid wedding dateISO configuration.');
    return;
  }

  // Default event duration: 2 hours.
  const endDate = new Date(startDate.getTime() + 2 * 60 * 60 * 1000);

  const event = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Wyvernstack//Betrothal Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:leanda-anjo-betrothal-${startDate.getTime()}@wyvernstack.com`,
    `DTSTAMP:${formatICSDate(new Date())}`,
    `DTSTART:${formatICSDate(startDate)}`,
    `DTEND:${formatICSDate(endDate)}`,
    `SUMMARY:${escapeICS('The Betrothal of Leanda & Anjo')}`,
    `LOCATION:${escapeICS('St. Assisi Church, Thuruthipuram')}`,
    `DESCRIPTION:${escapeICS('Join us to celebrate the betrothal of Leanda & Anjo. We look forward to celebrating this special day with you!')}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const file = new File(
    [event],
    'Leanda-and-Anjo-Betrothal.ics',
    { type: 'text/calendar;charset=utf-8' }
  );

  // Use the native share sheet when the device supports sharing files.
  if (
    typeof navigator.share === 'function' &&
    typeof navigator.canShare === 'function' &&
    navigator.canShare({ files: [file] })
  ) {
    try {
      await navigator.share({
        files: [file],
        title: 'Leanda & Anjo - Betrothal',
        text: 'Add our special day to your calendar. 🤍',
      });
      return;
    } catch (error) {
      // Do not trigger a download if the user simply cancels sharing.
      if (error instanceof Error && error.name === 'AbortError') {
        return;
      }
    }
  }

  // Fallback for browsers that do not support file sharing.
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');

  link.href = url;
  link.download = 'Leanda-and-Anjo-Betrothal.ics';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function Countdown() {
  const time = useCountdown(wedding.dateISO);
  const reduceMotion = useReducedMotion();

  const units = [
    ['Days', time.days],
    ['Hours', time.hours],
    ['Minutes', time.minutes],
    ['Seconds', time.seconds],
  ] as const;

  return (
    <section className="relative isolate overflow-hidden bg-[#F8F5EB] px-4 py-14 text-[#33372D] sm:px-8 sm:py-20">

      {/* Soft botanical background details */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 top-12 z-0 w-[150px] opacity-[0.10] mix-blend-multiply sm:w-[210px]"
      >
        <Image
          src="/images/decorations/botanical.webp"
          alt=""
          width={736}
          height={736}
          className="h-auto w-full"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 bottom-8 z-0 w-[145px] rotate-180 opacity-[0.11] mix-blend-multiply sm:w-[200px]"
      >
        <Image
          src="/images/decorations/botanical.webp"
          alt=""
          width={736}
          height={736}
          className="h-auto w-full"
        />
      </div>

      {/* Falling leaves */}

      {!reduceMotion &&
        fallingLeaves.map((leaf, index) => (
          <motion.div
            key={index}
            aria-hidden="true"
            className={`pointer-events-none absolute top-[-55px] z-0 ${leaf.size}`}
            style={{ left: leaf.left }}
            animate={{
              y: [0, leaf.distance],
              x: [0, index % 2 === 0 ? 35 : -30, 12],
              rotate: [0, leaf.rotation, leaf.rotation * 1.7],
              opacity: [0, 0.42, 0.32, 0],
            }}
            transition={{
              duration: leaf.duration,
              delay: leaf.delay,
              repeat: Infinity,
              repeatDelay: 2,
              ease: 'linear',
            }}
          >
            <Image
              src="/images/decorations/leaves.webp"
              alt=""
              width={736}
              height={1104}
              className="h-auto w-full opacity-70"
            />
          </motion.div>
        ))}

      <div className="section-shell relative z-10 mx-auto max-w-[900px]">

        {/* Save the date heading */}

        <Reveal className="mb-8 text-center sm:mb-10">
          <p className="font-italiana text-[11px] tracking-[.38em] text-[#596B4D] sm:text-xs">
            SAVE THE DATE
          </p>

          <div className="mx-auto mt-4 flex items-center justify-center gap-3">
            <span className="h-px w-9 bg-[#B5A36D]/60" />
            <span className="text-[11px] text-[#B5A36D]">✧</span>
            <span className="h-px w-9 bg-[#B5A36D]/60" />
          </div>
        </Reveal>

        {/* Couple photograph */}

        <Reveal>
          <div className="relative mx-auto w-full max-w-[780px] overflow-hidden border border-[#B5A36D]/40 bg-[#FFFEF8] p-1.5 sm:p-2">

            <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/9]">
              <Image
                src="/images/countdown-couple.webp"
                alt="Leanda and Anjo"
                fill
                sizes="(max-width: 768px) 100vw, 780px"
                quality={90}
                className="object-cover object-center"
              />
            </div>

          </div>
        </Reveal>

        {/* Countdown */}

        <Reveal delay={0.12} className="mx-auto mt-9 max-w-[650px] text-center sm:mt-12">

          <div className="grid grid-cols-4 gap-2 sm:gap-6">

            {units.map(([label, value]) => (
              <div key={label}>
                <p className="font-italiana text-[36px] leading-none tabular-nums text-[#596B4D] sm:text-5xl lg:text-6xl">
                  {String(value).padStart(2, '0')}
                </p>

                <p className="mt-2 font-italiana text-[9px] tracking-[.18em] text-[#8B9F7B] sm:mt-3 sm:text-[10px] sm:tracking-[.25em]">
                  {label.toUpperCase()}
                </p>
              </div>
            ))}

          </div>

          {/* Wedding date */}

          <div className="mt-8 sm:mt-10">
            <span className="mx-auto mb-4 block h-px w-12 bg-[#B5A36D]/60" />

            <p className="font-italiana text-[11px] tracking-[.22em] text-[#596B4D] sm:text-xs">
              {wedding.dateLabel.toUpperCase()}
            </p>

            {/* Add to Calendar */}

            <button
              type="button"
              onClick={addToCalendar}
              className="
                mx-auto mt-7 inline-flex items-center justify-center gap-2.5
                border border-[#596B4D]/50
                px-6 py-3
                font-italiana text-[10px] tracking-[.2em]
                text-[#596B4D]
                transition-colors duration-300
                hover:bg-[#596B4D] hover:text-[#F8F5EB]
                focus-visible:outline-none
                focus-visible:ring-2 focus-visible:ring-[#8B9F7B]
                focus-visible:ring-offset-2
                sm:mt-8 sm:px-7 sm:py-3.5
              "
            >
              <CalendarPlus size={15} strokeWidth={1.5} />
              ADD TO CALENDAR
            </button>

            <p className="mt-3 font-italiana text-[10px] tracking-wide text-[#8B9F7B]">
              Save the date and celebrate with us 🤍
            </p>
          </div>

        </Reveal>

      </div>
    </section>
  );
}
