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
export function WeddingExperience() {
  const [opened, setOpened] = useState(false);
  return (
    <main className="min-h-screen overflow-hidden">
      <AnimatePresence mode="wait">
        {!opened && (
          <SaveTheDate key="save-date" onOpen={() => setOpened(true)} />
        )}
      </AnimatePresence>
      {opened && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.12 }}
        >
          <Hero />
          <Story />
          <Couple />
          <Gallery />
          <Countdown />
          <Events />
          <Footer />
        </motion.div>
      )}
    </main>
  );
}
