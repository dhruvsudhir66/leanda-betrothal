
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Sparkle } from "lucide-react";

import { wedding } from "@/config/wedding";
import { Monogram } from "@/components/ui/monogram";

type SaveTheDateProps = {
  onOpen: () => void;
};

export function SaveTheDate({ onOpen }: SaveTheDateProps) {
  const reduceMotion = useReducedMotion();

  const handleOpenInvitation = () => {
    window.dispatchEvent(
      new Event("wedding-invitation-opened")
    );

    onOpen();
  };

  return (
    <motion.section
      initial={false}
      exit={{
        opacity: 0,
        scale: reduceMotion ? 1 : 0.99,
        y: reduceMotion ? 0 : -8,
      }}
      transition={{
        duration: reduceMotion ? 0.2 : 0.45,
        ease: "easeOut",
      }}
      className="
        save-date-scene grain relative isolate
        flex h-[100dvh] min-h-[100svh]
        max-h-[100dvh] w-full
        flex-col items-center justify-center
        overflow-hidden overscroll-none
        px-3 py-3
        sm:px-6 sm:py-5
      "
      aria-label="Save the date invitation cover"
    >
      {/* ======================================
          BACKGROUND PHOTOGRAPH
      ======================================= */}

      <div className="absolute inset-0 -z-0" aria-hidden="true">
        <Image
          src="/images/cover-optimized.webp"
          alt=""
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          quality={80}
          className="
            object-cover
            object-[center_54%]
          "
        />
      </div>

      {/* ======================================
          BACKGROUND OVERLAYS
      ======================================= */}

      {/* Cinematic sage overlay */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          bg-[linear-gradient(115deg,rgba(33,43,29,.48),rgba(51,61,43,.18)_48%,rgba(31,39,29,.38))]
        "
      />

      {/* Radial vignette */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          bg-[radial-gradient(ellipse_at_center,transparent_18%,rgba(20,27,18,.28)_100%)]
        "
      />

      {/* Subtle texture */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          opacity-[.10]
          [background-image:radial-gradient(rgba(255,255,255,.8)_0.65px,transparent_0.65px)]
          [background-size:5px_5px]
        "
      />

      {/* ======================================
          STATIC AMBIENT LIGHT
      ======================================= */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          bg-[radial-gradient(ellipse_at_15%_20%,rgba(247,231,167,.12),transparent_35%),radial-gradient(ellipse_at_85%_80%,rgba(185,199,166,.16),transparent_38%)]
        "
      />

      {/* ======================================
          INVITATION CARD
      ======================================= */}

      <motion.div
        initial={
          reduceMotion
            ? false
            : {
                opacity: 0,
                y: 20,
              }
        }
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: reduceMotion ? 0 : 0.65,
          delay: reduceMotion ? 0 : 0.05,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          save-date-card relative z-10
          my-auto flex min-h-0
          w-full max-w-[470px]
          shrink
          max-h-[calc(100dvh-48px)]
        "
      >
        {/* ======================================
            BOTANICAL ILLUSTRATION
        ======================================= */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -right-3 -top-8 z-0
            w-[65px] opacity-[0.30]
            min-[380px]:w-[80px]
            sm:-right-[60px] sm:-top-[78px]
            sm:w-[175px] sm:opacity-[0.45]
          "
        >
          <Image
            src="/images/butterfly-floral.webp"
            alt=""
            width={496}
            height={456}
            sizes="(max-width: 640px) 80px, 175px"
            className="h-auto w-full"
          />
        </div>

        {/* ======================================
            CARD PANEL
        ======================================= */}

        <div
          className="
            relative z-10 flex min-h-0 w-full
            flex-col justify-center
            overflow-hidden
            border border-[#a8b394]/70
            bg-[#f8f5eb]/[.97]
            px-4 py-3
            shadow-[0_24px_65px_rgba(13,20,11,.25)]
            min-[380px]:px-5
            sm:px-12 sm:py-10
          "
        >
          {/* INNER BORDER */}

          <div
            className="
              pointer-events-none absolute
              inset-[6px]
              border border-[#8b9f7b]/35
              sm:inset-[7px]
            "
          />

          {/* CORNER DETAILS */}

          <div
            className="
              pointer-events-none absolute
              left-2.5 top-2.5
              h-4 w-4
              border-l border-t border-[#8b9f7b]/70
              sm:left-3 sm:top-3 sm:h-5 sm:w-5
            "
          />

          <div
            className="
              pointer-events-none absolute
              right-2.5 top-2.5
              h-4 w-4
              border-r border-t border-[#8b9f7b]/70
              sm:right-3 sm:top-3 sm:h-5 sm:w-5
            "
          />

          <div
            className="
              pointer-events-none absolute
              bottom-2.5 left-2.5
              h-4 w-4
              border-b border-l border-[#8b9f7b]/70
              sm:bottom-3 sm:left-3 sm:h-5 sm:w-5
            "
          />

          <div
            className="
              pointer-events-none absolute
              bottom-2.5 right-2.5
              h-4 w-4
              border-b border-r border-[#8b9f7b]/70
              sm:bottom-3 sm:right-3 sm:h-5 sm:w-5
            "
          />

          {/* ======================================
              CARD CONTENT
          ======================================= */}

          <div
            className="
              relative z-10
              flex min-h-0 flex-col
              items-center justify-center
            "
          >
            {/* MONOGRAM */}

            <Monogram />

            {/* FAMILY INTRODUCTION */}

            <p
              className="
                eyebrow mt-2
                text-[7px] tracking-[.24em]
                min-[380px]:text-[8px]
                sm:mt-5 sm:text-[9px]
                sm:tracking-[.32em]
              "
            >
              Together with their families
            </p>

            {/* BETROTHAL HEADING */}

            <div
              className="
                mt-2 flex items-center
                gap-1.5 text-[var(--sage-dark)]
                min-[380px]:gap-2
                sm:mt-3 sm:gap-3
              "
            >
              <span
                className="
                  h-px w-4 bg-[var(--sage)]/65
                  min-[380px]:w-5 sm:w-7
                "
              />

              <Sparkle
                size={9}
                strokeWidth={1.1}
              />

              <span
                className="
                  whitespace-nowrap font-italiana
                  text-[9px] tracking-[.17em]
                  min-[380px]:text-[10px]
                  sm:text-[12px] sm:tracking-[.24em]
                "
              >
                THE BETROTHAL OF
              </span>

              <Sparkle
                size={9}
                strokeWidth={1.1}
              />

              <span
                className="
                  h-px w-4 bg-[var(--sage)]/65
                  min-[380px]:w-5 sm:w-7
                "
              />
            </div>

            {/* COUPLE NAMES */}

            <h1
              className="
                couple-script mt-2 w-full
                text-[clamp(2.2rem,9vw,4rem)]
                leading-tight
                sm:mt-5
              "
            >
              {wedding.bride}{" "}
              <span className="couple-ampersand">&</span>{" "}
              <span>
                <span className="groom-initial">A</span>
                {wedding.groom.slice(1)}
              </span>
            </h1>

            <p
              className="
                mt-1 font-italiana
                text-[8px] tracking-[.17em]
                text-[#777d69]
                sm:mt-2 sm:text-[10px]
                sm:tracking-[.25em]
              "
            >
              A PROMISE OF FOREVER
            </p>

            {/* ======================================
                COUPLE PHOTOGRAPH
            ======================================= */}

            <div
              className="
                photo-frame relative mt-3
                w-full p-[3px]
                sm:mt-7 sm:p-[6px]
              "
            >
              <div
                className="
                  relative aspect-[16/9]
                  max-h-[clamp(100px,23dvh,190px)]
                  overflow-hidden
                  bg-[#d9ddcf]
                  sm:aspect-[4/3]
                  sm:max-h-none
                "
              >
                <Image
                  src="/images/hero-card.webp"
                  alt={`${wedding.bride} and ${wedding.groom}`}
                  fill
                  sizes="(max-width: 640px) 90vw, 420px"
                  quality={80}
                  loading="eager"
                  fetchPriority="low"
                  className="
                    object-cover object-center
                    transition-transform duration-700
                    ease-out
                    sm:hover:scale-[1.035]
                  "
                />

                <div
                  className="
                    pointer-events-none absolute inset-0
                    bg-gradient-to-t
                    from-[#263322]/15
                    via-transparent to-white/10
                  "
                />
              </div>
            </div>

            {/* ======================================
                SAVE THE DATE
            ======================================= */}

            <div
              className="
                mt-3 flex w-full
                items-center justify-center gap-2
                sm:mt-6 sm:gap-4
              "
            >
              <span className="h-px flex-1 bg-[#8b9f7b]/45" />

              <p
                className="
                  whitespace-nowrap font-italiana
                  text-[12px] tracking-[.16em]
                  text-[#454d3b]
                  sm:text-[17px] sm:tracking-[.23em]
                "
              >
                SAVE THE DATE
              </p>

              <span className="h-px flex-1 bg-[#8b9f7b]/45" />
            </div>

            <p
              className="
                mt-1 text-[8px]
                font-medium tracking-[.16em]
                text-[#727765]
                sm:mt-2 sm:text-[10px]
                sm:tracking-[.22em]
              "
            >
              {wedding.dateLabel.toUpperCase()}
            </p>

            {/* ======================================
                OPEN INVITATION BUTTON
            ======================================= */}

            <button
              type="button"
              onClick={handleOpenInvitation}
              className="
                save-date-open group relative
                mt-3 inline-flex
                items-center justify-center gap-3
                border border-[#718363]
                bg-transparent
                px-5 py-2.5
                text-[8px] font-medium
                tracking-[.2em] text-[#536448]
                transition-colors duration-300 ease-out
                hover:border-[#596b4d]
                hover:bg-[#596b4d]
                hover:text-[#fffdf5]
                focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#718363]
                active:bg-[#46583d]
                min-[380px]:mt-4
                sm:mt-7 sm:gap-4
                sm:px-7 sm:py-[14px]
                sm:text-[9px] sm:tracking-[.23em]
              "
            >
              <span
                className="
                  relative z-10 text-current
                  transition-colors duration-300
                "
              >
                OPEN INVITATION
              </span>

              <ArrowDown
                size={13}
                strokeWidth={1.5}
                className="
                  relative z-10 shrink-0
                  text-current
                  transition-transform duration-300
                  group-hover:translate-y-1
                "
              />
            </button>

            <p
              className="
                mt-2 text-center
                text-[6px] tracking-[.13em]
                text-[#898b7e]
                min-[380px]:mt-3
                sm:mt-5 sm:text-[8px]
                sm:tracking-[.2em]
              "
            >
              WE WOULD LOVE TO CELEBRATE WITH YOU
            </p>
          </div>
        </div>
      </motion.div>

      {/* ======================================
          FIXED FOOTER
      ======================================= */}

      <p
        className="
          pointer-events-none absolute
          bottom-2 left-0 right-0 z-10
          text-center text-[7px]
          tracking-[.24em] text-white/85
          sm:bottom-5 sm:text-[8px]
          sm:tracking-[.3em]
        "
      >
        WITH LOVE, LEANDA & ANJO
      </p>
    </motion.section>
  );
}
