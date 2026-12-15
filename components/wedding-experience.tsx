
"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

import { SaveTheDate } from "@/components/sections/save-the-date";
import { Hero } from "@/components/sections/hero";
import { Story } from "@/components/sections/story";
import { Couple } from "@/components/sections/couple";
import { Countdown } from "@/components/sections/countdown";
import { Events } from "@/components/sections/events";
import { Footer } from "@/components/sections/footer";
import { Gallery } from "@/components/sections/gallery";
import { MusicPlayer } from "@/components/ui/MusicPlayer";
import { RSVP } from "./sections/rsvp";

export function WeddingExperience() {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    // Start music while the user's click interaction is active.
    window.dispatchEvent(
      new Event("wedding-invitation-opened")
    );

    setOpened(true);
  };

  return (
    <main className="min-h-screen overflow-hidden">

      {/* Keep the music player mounted from the beginning */}
      <MusicPlayer visible={opened} />

      {/* Save the Date cover */}
      <AnimatePresence mode="wait">
        {!opened && (
          <SaveTheDate
            key="save-date"
            onOpen={handleOpen}
          />
        )}
      </AnimatePresence>

      {/* Main wedding invitation */}
      {opened && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 0.9,
            delay: 0.12,
          }}
        >
          <Hero />
          <Story />
          <Couple />
          <Gallery />
          <Countdown />
          <Events />
          <RSVP />
          <Footer />
        </motion.div>
      )}

    </main>
  );
}
