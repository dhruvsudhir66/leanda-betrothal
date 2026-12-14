
"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Pause, Music2 } from "lucide-react";

type MusicPlayerProps = {
  visible?: boolean;
};

export function MusicPlayer({
  visible = false,
}: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);

  // Start music after the invitation is opened.
  useEffect(() => {
    const startMusic = async () => {
      const audio = audioRef.current;

      if (!audio || !audio.paused || document.hidden) return;

      try {
        await audio.play();
      } catch (error) {
        console.error("Music playback failed:", error);
      }
    };

    window.addEventListener(
      "wedding-invitation-opened",
      startMusic
    );

    return () => {
      window.removeEventListener(
        "wedding-invitation-opened",
        startMusic
      );
    };
  }, []);

  // Pause music whenever the page enters the background.
  useEffect(() => {
    const pauseMusic = () => {
      if (document.hidden) {
        audioRef.current?.pause();
      }
    };

    const handlePageHide = () => {
      audioRef.current?.pause();
    };

    document.addEventListener(
      "visibilitychange",
      pauseMusic
    );

    window.addEventListener(
      "pagehide",
      handlePageHide
    );

    return () => {
      document.removeEventListener(
        "visibilitychange",
        pauseMusic
      );

      window.removeEventListener(
        "pagehide",
        handlePageHide
      );
    };
  }, []);

  // Manual play / pause control.
  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio || document.hidden) return;

    if (audio.paused) {
      try {
        await audio.play();
      } catch (error) {
        console.error("Music playback failed:", error);
      }
    } else {
      audio.pause();
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/song.mp3"
        loop
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {visible && (
        <div className="fixed bottom-5 right-5 z-[100] sm:bottom-7 sm:right-7">
          <button
            type="button"
            onClick={toggleMusic}
            aria-label={
              isPlaying
                ? "Pause background music"
                : "Play background music"
            }
            aria-pressed={isPlaying}
            className="
              relative flex h-12 w-12 items-center justify-center
              rounded-full border border-[#B5A36D]/50
              bg-[#F8F5EB]/95 text-[#596B4D]
              shadow-[0_4px_18px_rgba(45,55,38,0.16)]
              backdrop-blur-sm transition-all duration-300
              hover:bg-white hover:shadow-lg
              focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-[#8B9F7B]
              sm:h-[50px] sm:w-[50px]
            "
          >
            {isPlaying ? (
              <Pause size={19} strokeWidth={1.6} />
            ) : (
              <Play
                size={19}
                strokeWidth={1.6}
                className="ml-0.5"
              />
            )}

            {isPlaying && (
              <span
                className="
                  absolute -right-1 -top-1 flex h-5 w-5
                  items-center justify-center rounded-full
                  border border-[#F8F5EB]
                  bg-[#8B9F7B] text-white
                "
              >
                <Music2 size={11} />
              </span>
            )}
          </button>
        </div>
      )}
    </>
  );
}
