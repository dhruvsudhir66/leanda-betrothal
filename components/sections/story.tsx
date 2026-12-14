
'use client';

import Image from 'next/image';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { useRef } from 'react';

import { Reveal } from '@/components/ui/reveal';
import { Monogram } from '@/components/ui/monogram';

export function Story() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [10, -10]
  );

  return (
    <section
      ref={sectionRef}
      id="story"
      aria-labelledby="story-heading"
      className="relative isolate overflow-hidden bg-[#F8F5EB] px-5 py-24 sm:px-8 sm:py-32 lg:py-36"
    >
      {/* =====================================
          WATERCOLOUR BACKGROUND DECORATIONS
      ====================================== */}

      {/* Florals - upper right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 top-8 z-0 w-[210px] opacity-[0.22] mix-blend-multiply sm:-right-16 sm:top-0 sm:w-[310px] lg:w-[370px]"
      >
        <Image
          src="/images/decorations/florals.webp"
          alt=""
          width={736}
          height={1104}
          className="h-auto w-full"
        />
      </div>

      {/* Botanical - lower left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 -left-12 z-0 w-[195px] opacity-[0.20] mix-blend-multiply sm:-bottom-16 sm:-left-16 sm:w-[290px] lg:w-[340px]"
      >
        <Image
          src="/images/decorations/botanical.webp"
          alt=""
          width={736}
          height={736}
          className="h-auto w-full"
        />
      </div>

      {/* Butterfly - upper left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[8%] top-[17%] z-0 w-[48px] opacity-[0.32] mix-blend-multiply sm:left-[13%] sm:top-[15%] sm:w-[65px]"
      >
        <Image
          src="/images/decorations/butterfly.webp"
          alt=""
          width={736}
          height={736}
          className="h-auto w-full"
        />
      </div>

      {/* Subtle background atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 z-0 h-[350px] w-[350px] rounded-full bg-[#B9C7A6]/10 blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-10 z-0 h-[350px] w-[350px] rounded-full bg-[#F7E7A7]/10 blur-[120px]"
      />

      {/* =====================================
          CONTENT
      ====================================== */}

      <div className="section-shell relative z-10">

        {/* Monogram */}
        <Reveal>
          <div className="flex justify-center">
            <Monogram />
          </div>
        </Reveal>

        {/* =====================================
            COUPLE PHOTOGRAPH
        ====================================== */}

        <Reveal className="mx-auto mt-20 w-full max-w-[390px] sm:mt-24">
          <div className="relative">

            {/* Outer gold outline */}
            <div
              aria-hidden="true"
              className="absolute -right-3 -top-3 h-full w-full border border-[#B5A36D]/40 sm:-right-4 sm:-top-4"
            />

            {/* Inner photograph frame */}
            <div className="relative border border-[#B5A36D]/30 bg-[#FFFEF8] p-2 sm:p-2.5">
              <div className="relative aspect-square overflow-hidden bg-[#E9E5D8]">

                <motion.div
                  className="absolute inset-0"
                  style={{ y: imageY }}
                >
                  <Image
                    src="/images/story.webp"
                    alt="Leanda and Anjo sharing a tender moment together"
                    fill
                    sizes="(max-width: 640px) 82vw, 390px"
                    quality={90}
                    className="object-cover object-center"
                  />
                </motion.div>

              </div>
            </div>

            {/* Small frame ornament */}
            <span
              aria-hidden="true"
              className="absolute -bottom-5 -right-5 z-10 font-italiana text-4xl text-[#B5A36D]"
            >
              ✧
            </span>

          </div>
        </Reveal>

        {/* =====================================
            STORY HEADING
        ====================================== */}

        <div className="mx-auto mt-20 w-full max-w-[680px] text-center sm:mt-24">

          <Reveal>
            <h2 id="story-heading" className="story-heading">
              Our
              <span className="story-heading-script">
                Little Story
              </span>
            </h2>
          </Reveal>

          {/* Decorative divider */}
          <Reveal delay={0.15}>
            <div className="mt-8 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-[#8B9F7B]/45" />

              <span className="font-italiana text-xl text-[#B5A36D]">
                ✧
              </span>

              <span className="h-px w-10 bg-[#8B9F7B]/45" />
            </div>
          </Reveal>

          {/* Story text */}
          <Reveal delay={0.25}>
            <div className="mx-auto mt-9 max-w-[550px] space-y-6">

              <p className="story-paragraph">
                We didn't plan to meet each other, but life had
                other plans! Our families brought us together,
                and somewhere between the conversations and
                little moments, we found our person.
              </p>

              <p className="story-paragraph">
                Now, we're all set to make a lifetime of
                memories together.
              </p>

            </div>
          </Reveal>

        </div>

        {/* =====================================
            SECTION ENDING
        ====================================== */}

        <Reveal delay={0.4}>
          <div className="mt-24 flex justify-center">
            <div className="flex items-center gap-4">
              <span className="h-px w-12 bg-[#8B9F7B]/35" />

              <span className="font-italiana text-lg text-[#B5A36D]">
                ✧
              </span>

              <span className="h-px w-12 bg-[#8B9F7B]/35" />
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
