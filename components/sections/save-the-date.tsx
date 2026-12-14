
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Sparkle } from "lucide-react";
import { wedding } from "@/config/wedding";
import { Monogram } from "@/components/ui/monogram";

type SaveTheDateProps = { onOpen: () => void };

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
      initial={{ opacity: 1 }}
      exit={
        reduceMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 1.025, filter: "blur(9px)" }
      }
      transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
      className="
        save-date-scene grain relative flex
        h-[100svh] min-h-0 w-full
        flex-col items-center justify-center
        overflow-hidden px-3 py-3
        sm:px-6 sm:py-5
      "
      aria-label="Save the date invitation cover"
    >
      {/* Background photograph */}
      <div
        className="absolute inset-0 scale-[1.035] bg-cover bg-[center_54%]"
        style={{
          backgroundImage: "url('/images/cover.webp')",
        }}
        aria-hidden="true"
      />

      {/* Background overlays */}
      <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(33,43,29,.48),rgba(51,61,43,.18)_48%,rgba(31,39,29,.38))]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_18%,rgba(20,27,18,.28)_100%)]" />
      <div className="absolute inset-0 opacity-[.14] [background-image:radial-gradient(rgba(255,255,255,.8)_0.65px,transparent_0.65px)] [background-size:5px_5px]" />

      {/* Ambient light */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-[12%] h-72 w-72 rounded-full bg-[#f7e7a7]/20 blur-[90px]"
        animate={
          reduceMotion ? undefined : { x: [0, 24, 0], y: [0, 18, 0] }
        }
        transition={{
          duration: 13,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-[8%] h-80 w-80 rounded-full bg-[#b9c7a6]/25 blur-[100px]"
        animate={
          reduceMotion ? undefined : { x: [0, -20, 0], y: [0, -16, 0] }
        }
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Invitation card */}
      <motion.div
        initial={
          reduceMotion
            ? false
            : { opacity: 0, y: 34, rotate: -0.8, scale: 0.985 }
        }
        animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
        transition={{
          duration: 1.15,
          delay: 0.12,
          ease: [0.2, 0.8, 0.2, 1],
        }}
        className="
          save-date-card relative z-10 my-auto
          w-full max-w-[470px] shrink min-h-0
        "
      >
        {/* Botanical illustration behind the card */}
        <motion.div
          aria-hidden="true"
          className="
            pointer-events-none absolute -right-3 -top-12 z-0
            w-[90px] opacity-[0.35]
            sm:-right-[60px] sm:-top-[78px]
            sm:w-[175px] sm:opacity-[0.45]
          "
          animate={
            reduceMotion ? undefined : { y: [0, -4, 0], rotate: [1, 0, 1] }
          }
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Image
            src="/images/butterfly-floral.png"
            alt=""
            width={496}
            height={456}
            priority
            className="h-auto w-full"
          />
        </motion.div>

        {/* Card panel */}
        <div
          className="
            relative z-10 overflow-hidden
            border border-[#a8b394]/70
            bg-[#f8f5eb]/[.97]
            px-4 pb-3 pt-3
            shadow-[0_32px_90px_rgba(13,20,11,.32)]
            backdrop-blur-sm
            min-[380px]:px-5
            sm:px-12 sm:pb-10 sm:pt-10
          "
        >
          {/* Inner border */}
          <div className="pointer-events-none absolute inset-[6px] border border-[#8b9f7b]/35 sm:inset-[7px]" />

          {/* Corner details */}
          <div className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 border-l border-t border-[#8b9f7b]/70 sm:left-3 sm:top-3 sm:h-5 sm:w-5" />
          <div className="pointer-events-none absolute right-2.5 top-2.5 h-4 w-4 border-r border-t border-[#8b9f7b]/70 sm:right-3 sm:top-3 sm:h-5 sm:w-5" />
          <div className="pointer-events-none absolute bottom-2.5 left-2.5 h-4 w-4 border-b border-l border-[#8b9f7b]/70 sm:bottom-3 sm:left-3 sm:h-5 sm:w-5" />
          <div className="pointer-events-none absolute bottom-2.5 right-2.5 h-4 w-4 border-b border-r border-[#8b9f7b]/70 sm:bottom-3 sm:right-3 sm:h-5 sm:w-5" />

          <div className="relative z-10 flex flex-col items-center">
            <Monogram />

            <p className="eyebrow mt-3 text-[8px] tracking-[.28em] sm:mt-5 sm:text-[9px] sm:tracking-[.32em]">
              Together with their families
            </p>

            {/* Betrothal heading */}
            <div className="mt-2 flex items-center gap-2 text-[var(--sage-dark)] sm:mt-3 sm:gap-3">
              <span className="h-px w-5 bg-[var(--sage)]/65 sm:w-7" />

              <Sparkle size={10} strokeWidth={1.1} />

              <span className="whitespace-nowrap font-italiana text-[10px] tracking-[.2em] sm:text-[12px] sm:tracking-[.24em]">
                THE BETROTHAL OF
              </span>

              <Sparkle size={10} strokeWidth={1.1} />

              <span className="h-px w-5 bg-[var(--sage)]/65 sm:w-7" />
            </div>

            {/* Couple names */}
            <h1 className="couple-script mt-3 w-full text-[clamp(2.5rem,10vw,4rem)] sm:mt-5">
              {wedding.bride}{" "}
              <span className="couple-ampersand">&</span>{" "}
              {wedding.groom}
            </h1>

            <p className="mt-1 font-italiana text-[9px] tracking-[.2em] text-[#777d69] sm:mt-2 sm:text-[10px] sm:tracking-[.25em]">
              A PROMISE OF FOREVER
            </p>

            {/* Couple photograph */}
            <div className="photo-frame relative mt-4 w-full p-[4px] sm:mt-7 sm:p-[6px]">
              <div className="relative aspect-[16/9] overflow-hidden bg-[#d9ddcf] sm:aspect-[4/3]">
                <Image
                  src="/images/hero-card.jpeg"
                  alt={`${wedding.bride} and ${wedding.groom}`}
                  fill
                  priority
                  sizes="(max-width: 640px) 90vw, 420px"
                  className="object-cover object-center transition-transform duration-[1800ms] ease-out sm:hover:scale-[1.045]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#263322]/15 via-transparent to-white/10" />
              </div>
            </div>

            {/* Save the date */}
            <div className="mt-4 flex w-full items-center justify-center gap-3 sm:mt-6 sm:gap-4">
              <span className="h-px flex-1 bg-[#8b9f7b]/45" />

              <p className="whitespace-nowrap font-italiana text-[14px] tracking-[.18em] text-[#454d3b] sm:text-[17px] sm:tracking-[.23em]">
                SAVE THE DATE
              </p>

              <span className="h-px flex-1 bg-[#8b9f7b]/45" />
            </div>

            <p className="mt-1.5 text-[9px] font-medium tracking-[.18em] text-[#727765] sm:mt-2 sm:text-[10px] sm:tracking-[.22em]">
              {wedding.dateLabel.toUpperCase()}
            </p>

            {/* Open invitation button */}
            <button
              type="button"
              onClick={handleOpenInvitation}
              className="
                save-date-open group relative mt-5
                inline-flex items-center justify-center gap-3
                border border-[#718363] bg-transparent
                px-6 py-3
                text-[8px] font-medium tracking-[.2em] text-[#536448]
                transition-all duration-500 ease-out
                hover:border-[#596b4d] hover:bg-[#596b4d]
                hover:text-[#fffdf5]
                focus-visible:outline focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#718363]
                active:bg-[#46583d]
                sm:mt-7 sm:gap-4 sm:px-7 sm:py-[14px]
                sm:text-[9px] sm:tracking-[.23em]
              "
            >
              <span className="relative z-10 text-current transition-colors duration-300 group-hover:text-[#fffdf5]">
                OPEN INVITATION
              </span>

              <ArrowDown
                size={13}
                strokeWidth={1.5}
                className="
                  relative z-10 shrink-0 text-current
                  transition-all duration-300
                  group-hover:translate-y-1
                  group-hover:text-[#fffdf5]
                "
              />
            </button>

            <p className="mt-3 text-center text-[7px] tracking-[.16em] text-[#898b7e] sm:mt-5 sm:text-[8px] sm:tracking-[.2em]">
              WE WOULD LOVE TO CELEBRATE WITH YOU
            </p>
          </div>
        </div>
      </motion.div>

      {/* Fixed footer inside the viewport */}
      <p
        className="
          absolute bottom-2 left-0 right-0 z-10
          text-center text-[7px] tracking-[.24em]
          text-white/85
          sm:bottom-5 sm:text-[8px] sm:tracking-[.3em]
        "
      >
        WITH LOVE, LEANDA & ANJO
      </p>
    </motion.section>
  );
}
