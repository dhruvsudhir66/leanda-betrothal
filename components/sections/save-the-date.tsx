"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Sparkle } from "lucide-react";
import { wedding } from "@/config/wedding";
import { Monogram } from "@/components/ui/monogram";

type SaveTheDateProps = { onOpen: () => void };

export function SaveTheDate({ onOpen }: SaveTheDateProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      initial={{ opacity: 1 }}
      exit={
        reduceMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 1.025, filter: "blur(9px)" }
      }
      transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
      className="save-date-scene grain relative flex min-h-[100svh] items-center justify-center overflow-hidden px-4 py-12 sm:px-6"
      aria-label="Save the date invitation cover"
    >
      {/* Atmospheric photograph and soft sage veil */}
      <div
        className="absolute inset-0 scale-[1.035] bg-cover bg-[center_54%]"
        style={{
          backgroundImage: "url('images/save-the-date.jpeg')",
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(33,43,29,.48),rgba(51,61,43,.18)_48%,rgba(31,39,29,.38))]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_18%,rgba(20,27,18,.28)_100%)]" />
      <div className="absolute inset-0 opacity-[.14] [background-image:radial-gradient(rgba(255,255,255,.8)_0.65px,transparent_0.65px)] [background-size:5px_5px]" />

      {/* Soft ambient light */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-[12%] h-72 w-72 rounded-full bg-[#f7e7a7]/20 blur-[90px]"
        animate={reduceMotion ? undefined : { x: [0, 24, 0], y: [0, 18, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-[8%] h-80 w-80 rounded-full bg-[#b9c7a6]/25 blur-[100px]"
        animate={reduceMotion ? undefined : { x: [0, -20, 0], y: [0, -16, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        initial={
          reduceMotion
            ? false
            : { opacity: 0, y: 34, rotate: -0.8, scale: 0.985 }
        }
        animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
        transition={{ duration: 1.15, delay: 0.12, ease: [0.2, 0.8, 0.2, 1] }}
        className="save-date-card relative z-10 w-full max-w-[470px]"
      >
        {/* Floating botanical illustration */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 -top-[76px] z-0 w-[135px] opacity-[0.45] sm:-right-[60px] sm:-top-[78px] sm:w-[175px]"
          animate={
            reduceMotion ? undefined : { y: [0, -4, 0], rotate: [1, 0, 1] }
          }
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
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

        <div className="relative overflow-hidden border border-[#a8b394]/70 bg-[#f8f5eb]/[.97] px-7 pb-8 pt-8 text-center shadow-[0_32px_90px_rgba(13,20,11,.32)] backdrop-blur-sm sm:px-12 sm:pb-10 sm:pt-10">
          <div className="pointer-events-none absolute inset-[7px] border border-[#8b9f7b]/35" />
          <div className="pointer-events-none absolute left-3 top-3 h-5 w-5 border-l border-t border-[#8b9f7b]/70" />
          <div className="pointer-events-none absolute right-3 top-3 h-5 w-5 border-r border-t border-[#8b9f7b]/70" />
          <div className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 border-b border-l border-[#8b9f7b]/70" />
          <div className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 border-b border-r border-[#8b9f7b]/70" />

          <div className="relative z-10 flex flex-col items-center">
            <Monogram />
            <p className="eyebrow mt-5 text-[9px] tracking-[.32em]">
              Together with their families
            </p>
            <div className="mt-3 flex items-center gap-3 text-[var(--sage-dark)]">
              <span className="h-px w-7 bg-[var(--sage)]/65" />
              <Sparkle size={11} strokeWidth={1.1} />
              <span className="font-italiana text-[12px] tracking-[.24em]">
                THE BETROTHAL OF
              </span>
              <Sparkle size={11} strokeWidth={1.1} />
              <span className="h-px w-7 bg-[var(--sage)]/65" />
            </div>

            <h1 className="couple-script mt-5 w-full">
              {wedding.bride} <span className="couple-ampersand">&</span>{" "}
              {wedding.groom}
            </h1>
            <p className="mt-2 font-italiana text-[10px] tracking-[.25em] text-[#777d69]">
              A PROMISE OF FOREVER
            </p>

            <div className="photo-frame relative mt-7 w-full p-[6px]">
              <div className="relative aspect-[4/3] overflow-hidden bg-[#d9ddcf]">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-[1800ms] ease-out hover:scale-[1.045]"
                  style={{
                    backgroundImage: "url('images/hero-cover.jpeg')",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#263322]/15 via-transparent to-white/10" />
              </div>
            </div>

            <div className="mt-6 flex w-full items-center justify-center gap-4">
              <span className="h-px flex-1 bg-[#8b9f7b]/45" />
              <p className="font-italiana text-[17px] tracking-[.23em] text-[#454d3b]">
                SAVE THE DATE
              </p>
              <span className="h-px flex-1 bg-[#8b9f7b]/45" />
            </div>
            <p className="mt-2 text-[10px] font-medium tracking-[.22em] text-[#727765]">
              {wedding.dateLabel.toUpperCase()}
            </p>

            <button
              type="button"
              onClick={onOpen}
              className="
    save-date-open
    group
    relative
    mt-7
    inline-flex
    items-center
    justify-center
    gap-4
    border
    border-[#718363]
    bg-transparent
    px-7
    py-[14px]
    text-[9px]
    font-medium
    tracking-[.23em]
    text-[#536448]
    transition-all
    duration-500
    ease-out
    hover:border-[#596b4d]
    hover:bg-[#596b4d]
    hover:text-[#fffdf5]
    focus-visible:outline
    focus-visible:outline-2
    focus-visible:outline-offset-4
    focus-visible:outline-[#718363]
    active:bg-[#46583d]
  "
            >
              <span className="relative z-10 text-current transition-colors duration-300 group-hover:text-[#fffdf5]">
                OPEN INVITATION
              </span>

              <ArrowDown
                size={13}
                strokeWidth={1.5}
                className="relative z-10 shrink-0 text-current transition-all duration-300 group-hover:translate-y-1 group-hover:text-[#fffdf5]"
              />
            </button>
            <p className="mt-5 text-[8px] tracking-[.2em] text-[#898b7e]">
              WE WOULD LOVE TO CELEBRATE WITH YOU
            </p>
          </div>
        </div>
      </motion.div>

      <p className="absolute bottom-5 left-0 right-0 z-10 text-center text-[8px] tracking-[.3em] text-white/85">
        WITH LOVE, LEANDA & ANJO
      </p>
    </motion.section>
  );
}
