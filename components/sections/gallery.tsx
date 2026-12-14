
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

import { Reveal } from "@/components/ui/reveal";

const galleryImages = [
  {
    src: "/images/couple-2.webp",
    alt: "A moment together",
    rotation: "-1.8deg",
  },
  {
    src: "/images/countdown-couple.webp",
    alt: "A favourite memory",
    rotation: "1.5deg",
  },
  {
    src: "/images/story.webp",
    alt: "A moment to remember",
    rotation: "1deg",
  },
  {
    src: "/images/hero.webp",
    alt: "Together in a beautiful moment",
    rotation: "-1.5deg",
  },
  {
    src: "/images/couple-6-optimized.webp",
    alt: "A beautiful moment together",
    rotation: "-1deg",
  },
  {
    src: "/images/couple-7.webp",
    alt: "A beautiful moment together",
    rotation: "1.8deg",
  },
];

function Polaroid({
  src,
  alt,
  rotation,
  delay = 0,
}: {
  src: string;
  alt: string;
  rotation: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <Reveal delay={delay}>
      <motion.div
        initial={
          reduceMotion
            ? false
            : { opacity: 0, y: 24, rotate: 0 }
        }
        whileInView={{
          opacity: 1,
          y: 0,
          rotate: rotation,
        }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.85,
          ease: [0.22, 1, 0.36, 1],
        }}
        whileHover={
          reduceMotion
            ? undefined
            : {
                y: -5,
                rotate: "0deg",
                scale: 1.025,
                transition: { duration: 0.3 },
              }
        }
        className="
          group relative mx-auto
          w-full max-w-[310px]
          bg-[#FFFDF7]
          p-[7px] pb-[7px]
          shadow-[0_8px_24px_rgba(65,67,49,0.13)]
          ring-1 ring-[#B5A36D]/20
          sm:p-[10px]
        "
      >
        {/* Photograph */}
        <div className="
          relative aspect-[4/5]
          w-full overflow-hidden
          bg-[#E9E5D8]
        ">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="
              (max-width: 640px) 44vw,
              (max-width: 1024px) 40vw,
              310px
            "
            quality={90}
            className="
              object-cover
              transition-transform duration-700
              ease-out group-hover:scale-[1.035]
            "
          />
        </div>

        {/* Translucent paper tape */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -top-[9px] left-1/2 z-10
            h-[23px] w-[76px]
            -translate-x-1/2 rotate-[-5deg]
            border-x border-white/30
            bg-[#E9E5D8]/75
            shadow-[0_2px_5px_rgba(65,67,49,0.08)]
            backdrop-blur-[2px]
            sm:-top-[11px]
            sm:h-[27px] sm:w-[94px]
          "
        />
      </motion.div>
    </Reveal>
  );
}

export function Gallery() {
  const reduceMotion = useReducedMotion();

  const leftColumn = galleryImages.filter((_, index) =>
    [0, 2, 4].includes(index)
  );

  const rightColumn = galleryImages.filter((_, index) =>
    [1, 3, 5].includes(index)
  );

  return (
    <section
      id="gallery"
      className="
        relative isolate overflow-hidden
        bg-[#F8F5EB]
        px-4 py-16
        sm:px-8 sm:py-20
        lg:py-24
      "
    >
      {/* Soft sage background wash */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -left-40 top-[15%]
          h-[420px] w-[420px]
          rounded-full bg-[#8B9F7B]/10
          blur-[110px]
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-40 bottom-[10%]
          h-[420px] w-[420px]
          rounded-full bg-[#B5A36D]/10
          blur-[110px]
        "
      />

      <div className="section-shell relative z-10">

        {/* Gallery heading */}
        <Reveal className="mb-14 text-center sm:mb-20">

          <p className="
            font-italiana text-[10px]
            tracking-[.32em] text-[#8B9F7B]
          ">
            LITTLE MOMENTS, BIG MEMORIES
          </p>

          <h2 className="
            mt-2 font-display text-3xl
            text-[#596B4D]
            sm:text-4xl lg:text-5xl
          ">
            A few moments
          </h2>

          <div className="
            mx-auto mt-4 flex items-center
            justify-center gap-3
          ">
            <span className="h-px w-9 bg-[#B5A36D]/50" />

            <span className="
              h-1.5 w-1.5 rotate-45
              border border-[#B5A36D]/70
            " />

            <span className="h-px w-9 bg-[#B5A36D]/50" />
          </div>

        </Reveal>

        {/* Asymmetrical scrapbook collage */}
        <div className="
          mx-auto grid max-w-[850px]
          grid-cols-2 items-start
          gap-x-4 gap-y-0
          sm:gap-x-9
          lg:gap-x-14
        ">

          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-10 sm:gap-14">

            {leftColumn.map((photo, index) => (
              <div
                key={photo.src}
                className={`
                  ${index === 1 ? "translate-x-1 sm:translate-x-3" : ""}
                  ${index === 2 ? "-translate-y-1 sm:-translate-y-2" : ""}
                `}
              >
                <Polaroid
                  src={photo.src}
                  alt={photo.alt}
                  rotation={photo.rotation}
                  delay={index * 0.12}
                />
              </div>
            ))}

          </div>

          {/* RIGHT COLUMN */}
          <div className="
            flex flex-col gap-10
            pt-12 sm:gap-14 sm:pt-20
          ">

            {rightColumn.map((photo, index) => (
              <div
                key={photo.src}
                className={`
                  ${index === 0 ? "translate-x-1 sm:translate-x-3" : ""}
                  ${index === 1 ? "-translate-x-1 sm:-translate-x-3" : ""}
                `}
              >
                <Polaroid
                  src={photo.src}
                  alt={photo.alt}
                  rotation={photo.rotation}
                  delay={0.15 + index * 0.12}
                />
              </div>
            ))}

          </div>

        </div>

        {/* Subtle closing ornament */}
        <Reveal className="mt-16 flex justify-center sm:mt-20">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-[#B5A36D]/45" />
            <span className="font-display text-xl text-[#8B9F7B]">
              &amp;
            </span>
            <span className="h-px w-10 bg-[#B5A36D]/45" />
          </div>
        </Reveal>

      </div>
    </section>
  );
}
