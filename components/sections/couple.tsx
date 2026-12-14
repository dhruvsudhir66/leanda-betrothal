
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

function Person({
  kind,
  name,
  parents,
  description,
  images,
  number,
}: PersonProps) {
  const reduceMotion = useReducedMotion();
  const isBride = kind === "the bride";

  return (
    <section
      className="
        relative isolate overflow-hidden
        bg-[#F8F5EB]
        px-4 py-12
        text-[#33372D]
        sm:px-8 sm:py-16
        lg:py-20
      "
    >
      {/* BRIDE DECORATION */}

      {isBride && (
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute right-[8%] top-[30%] z-0
            w-[30px] rotate-12 opacity-[0.2] mix-blend-multiply
            sm:right-[15%] sm:w-[44px]
          "
        >
          <Image
            src="/images/decorations/butterfly.png"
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
            pointer-events-none absolute right-0 top-0 z-0
            w-[130px] opacity-[0.12] mix-blend-multiply
            sm:w-[200px] lg:w-[240px]
          "
        >
          <Image
            src="/images/decorations/leaves.png"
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

        <Reveal className="mb-6 text-center sm:mb-9">
          <p className="font-italiana text-[10px] tracking-[.35em] text-[#8B9F7B]">
            {number}
            <span className="mx-3 text-[#B5A36D]">/</span>
            {kind.toUpperCase()}
          </p>
        </Reveal>

        {/* THREE IMAGE GALLERY */}

        <div
          className="
            mx-auto grid w-full max-w-[1200px]
            grid-cols-[0.95fr_1.3fr_0.95fr]
            items-center gap-2
            sm:gap-7
            lg:gap-12
          "
        >
          {/* FIRST IMAGE */}

          <Reveal className="relative z-10 mt-10 sm:mt-16">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
                relative rotate-[-3deg]
                border border-[#B5A36D]/35
                bg-[#F8F5EB] p-1.5
                shadow-[0_10px_30px_rgba(51,55,45,0.10)]
                sm:p-3
              "
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#E9E5D8]">
                <Image
                  src={images[0]}
                  alt={`${name} photograph 1`}
                  fill
                  sizes="(max-width: 640px) 31vw, (max-width: 1024px) 30vw, 370px"
                  quality={90}
                  className="object-cover transition-transform duration-700 hover:scale-[1.035]"
                />
              </div>
            </motion.div>
          </Reveal>

          {/* CENTRAL IMAGE */}

          <Reveal className="relative z-20">
            <motion.div
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 30, scale: 0.97 }
              }
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 1,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
                border border-[#B5A36D]/45
                bg-[#F8F5EB] p-1.5
                shadow-[0_18px_45px_rgba(51,55,45,0.14)]
                sm:p-3
              "
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#E9E5D8]">
                <Image
                  src={images[1]}
                  alt={`${name} portrait`}
                  fill
                  sizes="(max-width: 640px) 43vw, (max-width: 1024px) 42vw, 500px"
                  quality={90}
                  className="object-cover transition-transform duration-700 hover:scale-[1.035]"
                />
              </div>
            </motion.div>
          </Reveal>

          {/* THIRD IMAGE */}

          <Reveal className="relative z-10 mt-10 sm:mt-16">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.8,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
                relative rotate-[3deg]
                border border-[#B5A36D]/35
                bg-[#F8F5EB] p-1.5
                shadow-[0_10px_30px_rgba(51,55,45,0.10)]
                sm:p-3
              "
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#E9E5D8]">
                <Image
                  src={images[2]}
                  alt={`${name} photograph 3`}
                  fill
                  sizes="(max-width: 640px) 31vw, (max-width: 1024px) 30vw, 370px"
                  quality={90}
                  className="object-cover transition-transform duration-700 hover:scale-[1.035]"
                />
              </div>
            </motion.div>
          </Reveal>

        </div>

        {/* NAME AND PERSONAL DETAILS */}

        <Reveal className="mx-auto mt-8 max-w-[600px] text-center sm:mt-10">

          <p className="font-italiana text-[9px] tracking-[.3em] text-[#8B9F7B]">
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
            {name}
          </h2>

          {/* FINE ORNAMENT */}

          <div className="mx-auto mt-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#B5A36D]/40" />
            <span className="h-1.5 w-1.5 rotate-45 border border-[#B5A36D]/70" />
            <span className="h-px w-10 bg-[#B5A36D]/40" />
          </div>

          {/* PARENTS */}

          <p className="mx-auto mt-3 max-w-[460px] font-italiana text-[11px] leading-7 tracking-[.08em] text-[#77796E] sm:text-xs">
            {parents}
          </p>

          {/* DESCRIPTION */}

          <p className="mx-auto mt-3 max-w-[430px] text-[13px] leading-[2] text-[#686B60] sm:text-sm">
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
        parents="Daughter of Late Varghese Kudiyirikkal & Mrs. Ancy Varghese"
        description="Loves good conversations, family moments, little adventures and making memories along the way."
        images={[
          "/images/bride-2.jpeg",
          "/images/bride-1.jpeg",
          "/images/bride-3.jpeg",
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
          "/images/groom-1.jpeg",
          "/images/groom-2.jpeg",
          "/images/groom-3.jpeg",
        ]}
      />
    </>
  );
}
