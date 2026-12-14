# Leanda & Anjo — Wedding Invitation

A responsive, single-page wedding invitation starter built with Next.js App Router, TypeScript, Tailwind CSS v4 and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

```text
app/
  globals.css             Global theme tokens, typography and base styles
  layout.tsx              Root layout and metadata
  page.tsx                Entry page
components/
  wedding-experience.tsx   Save-the-date to invitation state transition
  sections/
    save-the-date.tsx     Opening invitation card
    hero.tsx              Full-screen hero and parallax
    story.tsx             Couple story timeline
    couple.tsx            Bride and groom profiles
    countdown.tsx         Live countdown
    events.tsx            Ceremony and reception details
    footer.tsx            Closing section
  ui/
    monogram.tsx          Reusable L & A monogram
    reveal.tsx            Scroll reveal primitive
config/
  wedding.ts              All editable couple, date, story and event content
hooks/
  use-countdown.ts        Countdown hook
lib/
  utils.ts                Shared class utility
public/
  images/                 User-provided visual references
```

## First customization pass

Edit `config/wedding.ts` to change the names, date, location, story copy, ceremony and reception details. Replace the Unsplash image URLs in the section components with the couple's approved photography before launch.

## Motion and performance notes

- Framer Motion handles entrance, reveal and parallax effects.
- Scroll reveals use `whileInView` with `once: true` to avoid replaying animations.
- The countdown interval is cleaned up on unmount.
- Reduced-motion preferences are respected by the reveal and opening-card animations; global CSS also minimizes motion for reduced-motion users.
- No animation libraries are loaded beyond Framer Motion; no navbar or client-side routing is required for this single-page experience.

## Before production

- Replace all placeholder photography and dummy copy.
- Confirm ceremony/reception details and timezone in `config/wedding.ts`.
- Add final RSVP destination and map links once supplied.
- Consider self-hosting the selected fonts and optimizing final images as AVIF/WebP assets.
- Run `npm run typecheck` and `npm run build` before deployment.
