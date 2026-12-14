
'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';

import { Reveal } from '@/components/ui/reveal';

const galleryImages = [
  {
    src: '/images/couple-1.jpeg',
    alt: 'A moment together',
    rotation: '-rotate-[2deg]',
  },
  {
    src: '/images/couple-2.jpeg',
    alt: 'A favourite memory',
    rotation: 'rotate-[1.5deg]',
  },
  {
    src: '/images/story.jpeg',
    alt: 'A moment to remember',
    rotation: '-rotate-[1deg]',
  },
  {
    src: '/images/hero.jpeg',
    alt: 'Together in a beautiful moment',
    rotation: 'rotate-[2deg]',
  },
  {
    src: '/images/save-the-date.jpeg',
    alt: 'Together in a beautiful moment',
    rotation: 'rotate-[2deg]',
  },
];

const butterflies = [
  {
    position: 'left-[4%] top-[20%]',
    size: 'w-[34px] sm:w-[46px]',
    rotation: '-rotate-12',
    duration: 5.5,
    delay: 0,
    distance: -13,
  },
  {
    position: 'right-[5%] top-[18%]',
    size: 'w-[31px] sm:w-[43px]',
    rotation: 'rotate-[18deg]',
    duration: 6.5,
    delay: 1.2,
    distance: 11,
  },
  {
    position: 'left-[6%] bottom-[18%]',
    size: 'w-[32px] sm:w-[44px]',
    rotation: 'rotate-[15deg]',
    duration: 6,
    delay: 2,
    distance: -10,
  },
  {
    position: 'right-[4%] bottom-[15%]',
    size: 'w-[35px] sm:w-[47px]',
    rotation: '-rotate-[20deg]',
    duration: 7,
    delay: 0.8,
    distance: 14,
  },
];

export function Gallery() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="gallery"
      className="relative isolate overflow-hidden bg-[#F8F5EB] px-5 py-16 sm:px-8 sm:py-24"
    >
      {/* Floating butterflies */}

      {!reduceMotion &&
        butterflies.map((butterfly, index) => (
          <motion.div
            key={index}
            aria-hidden="true"
            className={`pointer-events-none absolute z-0 ${butterfly.position} ${butterfly.size} ${butterfly.rotation}`}
            animate={{
              y: [0, butterfly.distance, 0],
              x: [0, index % 2 === 0 ? 8 : -8, 0],
              rotate: [
                index % 2 === 0 ? -8 : 12,
                index % 2 === 0 ? 5 : -5,
                index % 2 === 0 ? -8 : 12,
              ],
              scale: [1, 1.06, 1],
            }}
            transition={{
              duration: butterfly.duration,
              delay: butterfly.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <Image
              src="/images/decorations/butterfly.png"
              alt=""
              width={736}
              height={736}
              className="h-auto w-full opacity-75 drop-shadow-[0_2px_3px_rgba(89,107,77,0.18)]"
            />
          </motion.div>
        ))}

      <div className="section-shell relative z-10">

        {/* Gallery heading */}

        <Reveal className="mb-12 text-center sm:mb-16">
          <p className="font-italiana text-[10px] tracking-[.3em] text-[#8B9F7B]">
            LITTLE MOMENTS, BIG MEMORIES
          </p>

          <h2 className="mt-3 font-display text-3xl text-[#596B4D] sm:text-4xl">
            A few moments
          </h2>

          <div className="mx-auto mt-5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#B5A36D]/50" />
            <span className="text-[10px] text-[#B5A36D]">✧</span>
            <span className="h-px w-8 bg-[#B5A36D]/50" />
          </div>
        </Reveal>

        {/* Polaroid gallery */}

        <div className="mx-auto grid max-w-[790px] grid-cols-2 items-center justify-items-center gap-x-5 gap-y-9 sm:grid-cols-6 sm:gap-x-8 sm:gap-y-12">
          {galleryImages.map((image, index) => (
            <Reveal
              key={image.src}
              delay={index * 0.07}
              className={`w-full max-w-[250px] ${
                index < 3
                  ? 'sm:col-span-2'
                  : index === 3
                    ? 'sm:col-span-2 sm:col-start-2'
                    : 'sm:col-span-2 sm:col-start-4'
              }`}
            >
              <div
                className={`group relative mx-auto w-full ${image.rotation} transition-transform duration-500 hover:z-10 hover:rotate-0 hover:scale-[1.035]`}
              >
                <div className="relative bg-[#FFFEF8] p-[7px] pb-7 shadow-[0_5px_18px_rgba(65,67,49,0.10)] ring-1 ring-[#D8D0B9]/70 sm:p-[9px] sm:pb-9">
                  <div className="relative overflow-hidden bg-[#E9E5D8]">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={900}
                      height={1200}
                      sizes="(max-width: 640px) 44vw, 250px"
                      className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>

                  <span
                    aria-hidden="true"
                    className="absolute bottom-[10px] left-1/2 h-[2px] w-7 -translate-x-1/2 rounded-full bg-[#B5A36D]/55 sm:bottom-[13px]"
                  />
                </div>

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2 -top-2 h-5 w-5 rounded-full border border-[#B5A36D]/40 bg-[#F8F5EB]/80"
                />
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
