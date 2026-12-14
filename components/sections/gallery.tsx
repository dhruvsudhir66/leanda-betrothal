
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

import { Reveal } from "@/components/ui/reveal";

const galleryImages = [
  {
    src: "/images/couple-2.webp",
    alt: "A moment together",
    rotation: "-3deg",
  },
  {
    src: "/images/countdown-couple.webp",
    alt: "A favourite memory",
    rotation: "2deg",
  },
  {
    src: "/images/story.webp",
    alt: "A moment to remember",
    rotation: "-2deg",
  },
  {
    src: "/images/hero.webp",
    alt: "Together in a beautiful moment",
    rotation: "3deg",
  },
  {
    src: "/images/couple-6-optimized.webp",
    alt: "A beautiful moment together",
    rotation: "-2deg",
  },
  {
    src: "/images/couple-7.webp",
    alt: "A beautiful moment together",
    rotation: "2deg",
  },
];

function Polaroid({
  src,
  alt,
  rotation,
  index,
}: {
  src: string;
  alt: string;
  rotation: string;
  index: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              y: 24,
              rotate: 0,
            }
      }
      whileInView={{
        opacity: 1,
        y: 0,
        rotate: rotation,
      }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.75,
        delay: index * 0.09,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={
        reduceMotion
          ? undefined
          : {
              y: -8,
              rotate: "0deg",
              scale: 1.04,
              zIndex: 20,
              transition: { duration: 0.3 },
            }
      }
      className="
        group relative
        w-full
        bg-[#FFFDF7]
        p-[6px] pb-[16px]
        shadow-[0_7px_22px_rgba(65,67,49,0.15)]
        ring-1 ring-[#B5A36D]/25
        sm:p-[9px] sm:pb-[22px]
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
            (max-width: 640px) 43vw,
            (max-width: 1024px) 28vw,
            260px
          "
          quality={90}
          className="
            object-cover
            transition-transform duration-700
            ease-out group-hover:scale-[1.05]
          "
        />
      </div>

      {/* Paper tape */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -top-[7px] left-1/2 z-10
          h-[19px] w-[55px]
          -translate-x-1/2 -rotate-6
          border-x border-white/40
          bg-[#E9E5D8]/80
          shadow-sm backdrop-blur-[2px]
          sm:-top-[10px]
          sm:h-[25px] sm:w-[82px]
        "
      />
    </motion.div>
  );
}

export function Gallery() {
  return (
    <section
      id="gallery"
      className="
        relative isolate overflow-hidden
        bg-[#F8F5EB]
        px-4 py-12
        sm:px-8 sm:py-16
        lg:py-20
      "
    >
      {/* Soft background wash */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -left-40 top-[10%]
          h-[350px] w-[350px]
          rounded-full bg-[#8B9F7B]/10
          blur-[100px]
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-40 bottom-[5%]
          h-[350px] w-[350px]
          rounded-full bg-[#B5A36D]/10
          blur-[100px]
        "
      />

      <div className="section-shell relative z-10">

        {/* Heading */}
        <Reveal className="mb-9 text-center sm:mb-12">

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

        {/* POLAROID FILMSTRIP */}
        <div className="
          relative mx-auto
          max-w-[1050px]
        ">

          {/* Desktop horizontal strip */}
          <div className="
            hidden md:flex
            items-center justify-center
            px-5 py-12
          ">
            {galleryImages.map((photo, index) => (
              <div
                key={photo.src}
                className={`
                  relative w-[18%] max-w-[190px]
                  shrink-0
                  ${index % 2 === 0
                    ? "translate-y-5"
                    : "-translate-y-5"}
                  ${index > 0 ? "-ml-5 lg:-ml-7" : ""}
                `}
                style={{ zIndex: index + 1 }}
              >
                <Polaroid
                  src={photo.src}
                  alt={photo.alt}
                  rotation={photo.rotation}
                  index={index}
                />
              </div>
            ))}
          </div>

          {/* Mobile staggered strip */}
          <div className="
            grid grid-cols-2
            items-start gap-x-3 gap-y-5
            px-1 py-3
            md:hidden
          ">
            {galleryImages.map((photo, index) => (
              <div
                key={photo.src}
                className={`
                  relative
                  ${index % 2 === 1 ? "translate-y-7" : ""}
                  ${index === 2 ? "translate-x-1" : ""}
                  ${index === 5 ? "-translate-x-1" : ""}
                `}
              >
                <Polaroid
                  src={photo.src}
                  alt={photo.alt}
                  rotation={photo.rotation}
                  index={index}
                />
              </div>
            ))}
          </div>

        </div>

        {/* Closing ornament */}
        <Reveal className="mt-9 flex justify-center sm:mt-12">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-[#B5A36D]/45" />

            <span className="
              font-display text-xl text-[#8B9F7B]
            ">
              &amp;
            </span>

            <span className="h-px w-10 bg-[#B5A36D]/45" />
          </div>
        </Reveal>

      </div>
    </section>
  );
}
