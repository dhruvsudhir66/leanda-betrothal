"use client";

import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useRef } from "react";

import { Reveal } from "@/components/ui/reveal";
import { Monogram } from "@/components/ui/monogram";
import { wedding } from "@/config/wedding";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, reduceMotion ? 0 : 65],
  );

  const imageScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1.02, reduceMotion ? 1.02 : 1.09],
  );

  return (
    <section
      ref={ref}
      id="hero"
      aria-label="Leanda and Anjo's betrothal"
      className="hero-section relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#263322] text-[#F8F5EB]"
    >
      {/* ======================================
          BACKGROUND PHOTOGRAPH
      ======================================= */}

      <motion.div
        className="absolute inset-0"
        style={{
          y: imageY,
          scale: imageScale,
        }}
        aria-hidden="true"
      >
        <Image
          src="/images/cover-optimized.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={90}
          className="object-cover object-[center_43%] sm:object-center"
        />
      </motion.div>

      {/* ======================================
          IMAGE TREATMENT
      ======================================= */}

      {/* Overall soft sage tint */}
      <div className="absolute inset-0 bg-[#263322]/20" />

      {/* Top gradient for monogram */}
      <div className="absolute inset-x-0 top-0 h-[40%] bg-gradient-to-b from-[#172218]/65 via-[#263322]/25 to-transparent" />

      {/* Bottom gradient for typography */}
      <div className="absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-[#172218]/85 via-[#263322]/55 to-transparent" />

      {/* Soft overall cinematic treatment */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(25,37,24,.20)_100%)]" />

      {/* ======================================
          TOP CONTENT
      ======================================= */}

      <div className="relative z-10 flex flex-col items-center px-5 pt-[6vh] text-center sm:pt-[7vh]">
        {/* Monogram */}
        <Reveal>
          <div className="flex justify-center">
            <Monogram light />
          </div>
        </Reveal>

        {/* Family introduction */}
        <Reveal delay={0.15}>
          <p className="hero-eyebrow mt-5">TOGETHER WITH THEIR FAMILIES</p>
        </Reveal>

        {/* Betrothal label */}
        <Reveal delay={0.25}>
          <div className="mt-5 flex items-center justify-center gap-4">
            <span className="h-px w-7 bg-[#F7E7A7]/70 sm:w-10" />

            <p className="font-italiana text-[11px] tracking-[.28em] text-[#F7E7A7] sm:text-[13px]">
              THE BETROTHAL OF
            </p>

            <span className="h-px w-7 bg-[#F7E7A7]/70 sm:w-10" />
          </div>
        </Reveal>
      </div>

      {/* ======================================
          OPEN PHOTOGRAPH AREA

          Keep this area free from text.
      ======================================= */}

      <div aria-hidden="true" className="relative min-h-0 flex-1" />

      {/* ======================================
          BOTTOM CONTENT
      ======================================= */}

      <div className="relative z-10 flex flex-col items-center px-5 pb-[7vh] text-center sm:px-8 sm:pb-[7vh]">
        {/* Couple names */}
        <Reveal delay={0.15}>
          <h1 className="hero-couple-names justify-center">
            <span>{wedding.bride}</span>
            <span className="hero-ampersand">&nbsp;&</span>
            <span>
              <span className="groom-initial-hero">A</span>
              {wedding.groom.slice(1)}
            </span>
          </h1>
        </Reveal>

        {/* Wedding date */}
        <Reveal delay={0.25}>
          <div className="mt-5 flex items-center justify-center gap-4">
            <span className="h-px w-8 bg-[#F7E7A7]/60" />

            <p className="hero-date">{wedding.dateLabel.toUpperCase()}</p>

            <span className="h-px w-8 bg-[#F7E7A7]/60" />
          </div>
        </Reveal>

        {/* Invitation message */}
        <Reveal delay={0.35}>
          <p className="hero-description mt-5 max-w-[440px]">
            With grateful hearts, we invite you to join us as we celebrate a
            beautiful beginning and the promise of a lifetime together.
          </p>
        </Reveal>

        {/* Butter yellow ornament */}
        <Reveal delay={0.45}>
          <div className="mt-6 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#F7E7A7]/55" />

            <span className="hero-ornament">✧</span>

            <span className="h-px w-8 bg-[#F7E7A7]/55" />
          </div>
        </Reveal>
      </div>

      {/* ======================================
          BOTTOM SIGNATURE
      ======================================= */}

      <div className="absolute bottom-3 left-0 right-0 z-10 px-4 text-center">
        <p className="text-[7px] tracking-[.28em] text-white/65 sm:text-[8px]">
          LEANDA & ANJO · A CELEBRATION OF LOVE
        </p>
      </div>
    </section>
  );
}
