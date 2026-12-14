"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

import { Reveal } from "@/components/ui/reveal";

type PersonProps = {
  kind: "the bride" | "the groom";
  name: string;
  parents: string;
  description: string;
  images: [string, string, string];
  number: string;
};

function Polaroid({
  src,
  alt,
  rotation,
  delay = 0,
  className = "",
}: {
  src: string;
  alt: string;
  rotation: number;
  delay?: number;
  className?: string;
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
              rotate: rotation * 0.5,
            }
      }
      whileInView={{
        opacity: 1,
        y: 0,
        rotate: rotation,
      }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.85,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={
        reduceMotion
          ? undefined
          : {
              y: -5,
              rotate: 0,
              scale: 1.025,
              transition: { duration: 0.3 },
            }
      }
      className={`
        absolute
        bg-[#FFFDF7]
        p-[6px] pb-[18px]
        shadow-[0_10px_28px_rgba(43,48,34,0.18)]
        ring-1 ring-[#B5A36D]/25
        sm:p-[10px] sm:pb-[26px]
        ${className}
      `}
    >
      {/* Photograph */}
      <div
        className="
        relative aspect-[4/5]
        w-full overflow-hidden
        bg-[#E9E5D8]
      "
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="
            (max-width: 640px) 60vw,
            (max-width: 1024px) 45vw,
            400px
          "
          quality={85}
          className="
            object-cover
            transition-transform duration-700
            ease-out
          "
        />
      </div>

      {/* Translucent paper tape */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -top-[8px] left-1/2 z-30
          h-[19px] w-[58px]
          -translate-x-1/2 -rotate-6
          border-x border-white/40
          bg-[#E9E5D8]/80
          shadow-sm backdrop-blur-[2px]
          sm:-top-3 sm:h-7 sm:w-24
        "
      />
    </motion.div>
  );
}

function Person({
  kind,
  name,
  parents,
  description,
  images,
  number,
}: PersonProps) {
  const isBride = kind === "the bride";

  return (
    <section
      className="
        relative isolate overflow-hidden
        bg-[#F8F5EB]
        px-4 py-14
        text-[#33372D]
        sm:px-8 sm:py-20
        lg:py-24
      "
    >
      {/* BRIDE DECORATION */}
      {isBride && (
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            right-[5%] top-[27%] z-0
            w-[30px] rotate-12
            opacity-[0.2] mix-blend-multiply
            sm:right-[12%] sm:w-[44px]
          "
        >
          <Image
            src="/images/decorations/butterfly.webp"
            alt=""
            width={736}
            height={736}
            className="h-auto w-full"
          />
        </div>
      )}

      {/* GROOM DECORATION */}
      {!isBride && (
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            right-0 top-0 z-0
            w-[130px] opacity-[0.12]
            mix-blend-multiply
            sm:w-[200px] lg:w-[240px]
          "
        >
          <Image
            src="/images/decorations/leaves.webp"
            alt=""
            width={736}
            height={1104}
            className="h-auto w-full"
          />
        </div>
      )}

      {/* MAIN CONTENT */}
      <div className="section-shell relative z-10">
        {/* SECTION NUMBER */}
        <Reveal className="mb-10 text-center sm:mb-14">
          <p
            className="
            font-italiana text-[10px]
            tracking-[.35em] text-[#8B9F7B]
          "
          >
            {number}
            <span className="mx-3 text-[#B5A36D]">/</span>
            {kind.toUpperCase()}
          </p>

          <div
            className="
            mx-auto mt-4 flex items-center
            justify-center gap-3
          "
          >
            <span className="h-px w-8 bg-[#B5A36D]/45" />

            <span
              className="
              h-1.5 w-1.5 rotate-45
              border border-[#B5A36D]/70
            "
            />

            <span className="h-px w-8 bg-[#B5A36D]/45" />
          </div>
        </Reveal>

        {/* THREE-PHOTO OVERLAPPING SCRAPBOOK */}
        <div
          className="
          relative mx-auto
          w-full max-w-[850px]
          h-[390px]
          sm:h-[530px]
          lg:h-[590px]
        "
        >
          {/* LARGE CENTRAL PHOTO - BACK LAYER */}
          <Polaroid
            src={images[1]}
            alt={`${name} portrait`}
            rotation={0}
            delay={0.2}
            className="
              left-1/2 top-[2%]
              z-10 w-[58%]
              -translate-x-1/2
              sm:top-0 sm:w-[56%]
            "
          />

          {/* LEFT PHOTO - FRONT LAYER */}
          <Polaroid
            src={images[0]}
            alt={`${name} photograph 1`}
            rotation={-7}
            delay={0.1}
            className="
              left-0 top-[29%]
              z-20 w-[38%]
              sm:left-[2%] sm:top-[25%]
              sm:w-[36%]
            "
          />

          {/* RIGHT PHOTO - FRONT LAYER */}
          <Polaroid
            src={images[2]}
            alt={`${name} photograph 3`}
            rotation={7}
            delay={0.3}
            className="
              right-0 top-[29%]
              z-20 w-[38%]
              sm:right-[2%] sm:top-[25%]
              sm:w-[36%]
            "
          />
        </div>

        {/* NAME AND PERSONAL DETAILS */}
        <Reveal
          className="
          relative mx-auto mt-5
          max-w-[600px] text-center
          sm:mt-8
        "
        >
          <p
            className="
            font-italiana text-[9px]
            tracking-[.3em] text-[#8B9F7B]
          "
          >
            {isBride ? "INTRODUCING THE BRIDE" : "INTRODUCING THE GROOM"}
          </p>

          <h2
            className="
  couple-person-name mt-2
  text-[58px] leading-[1.12]
  text-[#596B4D]
  sm:mt-3 sm:text-[72px]
  lg:text-[80px]
"
          >
            {isBride ? (
              name
            ) : (
              <>
                <span className="groom-initial-couple">A</span>
                {name.slice(1)}
              </>
            )}
          </h2>

          {/* FINE ORNAMENT */}
          <div
            className="
            mx-auto mt-4 flex items-center
            justify-center gap-3
          "
          >
            <span className="h-px w-10 bg-[#B5A36D]/40" />

            <span
              className="
              h-1.5 w-1.5 rotate-45
              border border-[#B5A36D]/70
            "
            />

            <span className="h-px w-10 bg-[#B5A36D]/40" />
          </div>

          {/* PARENTS */}
          <p
            className="
            mx-auto mt-3 max-w-[460px]
            font-italiana text-[11px]
            leading-7 tracking-[.08em]
            text-[#77796E] sm:text-xs
          "
          >
            {parents}
          </p>

          {/* DESCRIPTION */}
          <p
            className="
            mx-auto mt-3 max-w-[430px]
            text-[13px] leading-[2]
            text-[#686B60] sm:text-sm
          "
          >
            {description}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function Couple() {
  return (
    <>
      {/* BRIDE */}
      <Person
        number="01"
        kind="the bride"
        name="Leanda"
        parents="Daughter of  Late Varghese Kudiyirikkal and Mrs. Ancy Varghese, sister to Loyed Varghese, and blessed to have Aneena as part of our family."
        description="Forever grateful for the love, values and cherished memories that make my family my greatest blessing."
        images={[
          "/images/bride-2.webp",
          "/images/bride-1.webp",
          "/images/bride-3.webp",
        ]}
      />

      {/* GROOM */}
      <Person
        number="02"
        kind="the groom"
        name="Anjo"
        parents="Son of Mr. Anto P D & Mrs. Ruby Anto"
        description="A kind and thoughtful soul who finds happiness in the little things. He loves spending time with family, sharing laughter and looking forward to all the adventures life has in store."
        images={[
          "/images/groom-1.webp",
          "/images/groom-2.webp",
          "/images/groom-3.webp",
        ]}
      />
    </>
  );
}
