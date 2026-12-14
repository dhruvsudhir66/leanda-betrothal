
import Image from 'next/image';

import { wedding } from '@/config/wedding';

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#F8F5EB] px-6 pb-12 pt-14 text-center sm:pb-14 sm:pt-20">

      {/* Left sunflower */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 -left-5 z-0 w-[135px] opacity-[0.17] mix-blend-multiply sm:-bottom-12 sm:left-0 sm:w-[190px] lg:w-[225px]"
      >
        <Image
          src="/images/decorations/sunflower.webp"
          alt=""
          width={736}
          height={736}
          className="h-auto w-full"
        />
      </div>

      {/* Right sunflower - mirrored */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 -right-5 z-0 w-[135px] -scale-x-100 opacity-[0.17] mix-blend-multiply sm:-bottom-12 sm:right-0 sm:w-[190px] lg:w-[225px]"
      >
        <Image
          src="/images/decorations/sunflower.webp"
          alt=""
          width={736}
          height={736}
          className="h-auto w-full"
        />
      </div>

      <div className="section-shell relative z-10">

        {/* Top ornamental divider */}
        <div className="mx-auto mb-12 flex max-w-[900px] items-center gap-4 sm:mb-16">
          <span className="h-px flex-1 bg-[#B5A36D]/35" />
          <span className="text-xs text-[#B5A36D]">✧</span>
          <span className="h-px flex-1 bg-[#B5A36D]/35" />
        </div>

        <p className="font-italiana text-[10px] tracking-[.3em] text-[#8B9F7B]">
          WITH LOVE
        </p>

        <p className="mt-6 font-italiana text-xl tracking-[.12em] text-[#33372D]">
          LEANDA <span className="text-[#B5A36D]">&</span> ANJO
        </p>

        <p className="mt-2 text-[10px] tracking-[.2em] text-[#77796E]">
          {wedding.dateLabel.toUpperCase()}
        </p>

        <div className="mx-auto mt-9 flex max-w-[150px] items-center gap-3">
          <span className="h-px flex-1 bg-[#B5A36D]/30" />
          <span className="text-[9px] text-[#B5A36D]">✧</span>
          <span className="h-px flex-1 bg-[#B5A36D]/30" />
        </div>

        {/* Wyvernstack credit */}
        <div className="mt-6 flex flex-col items-center gap-2">
          <p className="text-[9px] tracking-[.16em] text-[#77796E]">
            CRAFTED WITH CARE BY
          </p>

          <a
            href="https://wyvernstack.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-italiana text-[11px] tracking-[.2em] text-[#596B4D] transition-opacity hover:opacity-65"
          >
            WYVERNSTACK
          </a>

          <a
            href="https://www.instagram.com/wyvernstack/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Wyvernstack on Instagram"
            className="mt-1 text-[10px] tracking-[.08em] text-[#8B9F7B] transition-colors hover:text-[#596B4D]"
          >
            Instagram
          </a>
        </div>

      </div>
    </footer>
  );
}
