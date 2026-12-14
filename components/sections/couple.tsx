
'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';

import { Reveal } from '@/components/ui/reveal';

type PersonProps = {
  kind: 'the bride' | 'the groom';
  name: string;
  parents: string;
  description: string;
  image: string;
  imagePosition?: string;
  number: string;
};

function Person({
  kind,
  name,
  parents,
  description,
  image,
  imagePosition = 'center',
  number,
}: PersonProps) {
  const reduceMotion = useReducedMotion();
  const isBride = kind === 'the bride';

  return (
    <section className="relative isolate overflow-hidden bg-[#F8F5EB] px-5 py-24 text-[#33372D] sm:px-8 sm:py-32 lg:py-36">

      {/* BRIDE DECORATIONS */}

      {isBride && (
        <>
          {/* Florals: always anchored to the left */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 z-0 w-[150px] opacity-[0.13] mix-blend-multiply sm:w-[210px] lg:w-[250px]"
          >
          </div>

          {/* Butterfly in open space */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[12%] top-[38%] z-0 w-[35px] rotate-12 opacity-[0.22] mix-blend-multiply sm:right-[18%] sm:w-[46px]"
          >
            <Image
              src="/images/decorations/butterfly.png"
              alt=""
              width={736}
              height={736}
              className="h-auto w-full"
            />
          </div>
        </>
      )}

      {/* GROOM DECORATIONS */}

      {!isBride && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 z-0 w-[155px] opacity-[0.13] mix-blend-multiply sm:w-[220px] lg:w-[260px]"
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

        {/* Section number */}

        <Reveal className="mb-12 text-center sm:mb-16">
          <p className="font-italiana text-[10px] tracking-[.35em] text-[#8B9F7B]">
            {number}
            <span className="mx-3 text-[#B5A36D]">/</span>
            {kind.toUpperCase()}
          </p>
        </Reveal>

        {/* Portrait */}

        <Reveal className="mx-auto w-full max-w-[290px] sm:max-w-[330px]">
          <div className="relative border border-[#B5A36D]/35 p-2">
            <div className="relative aspect-[4/5] overflow-hidden bg-[#E9E5D8]">

              <motion.div
                className="absolute inset-0"
                initial={reduceMotion ? false : { scale: 1.04 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 1.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Image
                  src={image}
                  alt={`${name}, ${kind}`}
                  fill
                  sizes="(max-width: 640px) 80vw, 330px"
                  quality={90}
                  className="object-cover"
                  style={{ objectPosition: imagePosition }}
                />
              </motion.div>

            </div>
          </div>
        </Reveal>

        {/* Name and personal details */}

        <Reveal className="mx-auto mt-14 max-w-[520px] text-center sm:mt-16">

          <p className="font-italiana text-[9px] tracking-[.3em] text-[#8B9F7B]">
            {isBride ? 'INTRODUCING THE BRIDE' : 'INTRODUCING THE GROOM'}
          </p>

          <h2 className="couple-person-name mt-4 text-[58px] leading-[1.12] text-[#596B4D] sm:text-[72px] lg:text-[80px]">
            {name}
          </h2>

          {/* Fine ornament */}

          <div className="mx-auto mt-7 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#B5A36D]/40" />
            <span className="h-1.5 w-1.5 rotate-45 border border-[#B5A36D]/70" />
            <span className="h-px w-10 bg-[#B5A36D]/40" />
          </div>

          {/* Parents */}

          <p className="mx-auto mt-7 max-w-[420px] font-italiana text-[11px] leading-7 tracking-[.08em] text-[#77796E] sm:text-xs">
            {parents}
          </p>

          {/* Description */}

          <p className="mx-auto mt-7 max-w-[360px] text-[13px] leading-[2] text-[#686B60] sm:text-sm">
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
      <Person
        number="01"
        kind="the bride"
        name="Leanda"
        parents="Daughter of Late Varghese Kudiyirikkal & Mrs. Ancy Varghese"
        description="Loves good conversations, family moments, little adventures and making memories along the way."
        image="/images/bride.jpeg"
        imagePosition="center 35%"
      />

      <Person
        number="02"
        kind="the groom"
        name="Anjo"
        parents="Son of Mr. Anto P D & Mrs. Ruby Anto"
        description="A kind and thoughtful soul who finds happiness in the little things. He loves spending time with family, sharing laughter and looking forward to all the adventures life has in store."
        image="/images/groom.jpeg"
        imagePosition="center 35%"
      />
    </>
  );
}
