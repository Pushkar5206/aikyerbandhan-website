"use client";

import { useRef, useState } from "react";

export default function AmbientMusic() {
  const [muted, setMuted] = useState(true);
  const [playError, setPlayError] = useState(false);
  const audioRef = useRef(null);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (muted) {
      audio.muted = false;
      audio.volume = 0.32;
      try {
        await audio.play();
        setPlayError(false);
        setMuted(false);
      } catch (error) {
        console.error("Unable to play Divine Temple Raga:", error);
        audio.muted = true;
        setPlayError(true);
      }
    } else {
      audio.muted = true;
      setMuted(true);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/Divine%20Temple%20Raga.mp3"
        loop
        preload="auto"
        aria-hidden="true"
      />
      <button
        className="ambient-music-button"
        type="button"
        aria-label={
          playError
            ? "সঙ্গীত চালানো যায়নি"
            : muted
              ? "পটভূমি সঙ্গীত চালু করুন"
              : "পটভূমি সঙ্গীত বন্ধ করুন"
        }
        aria-pressed={!muted}
        onClick={toggleMusic}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {muted ? (
            <>
              <path d="M11 5 6.5 9H3v6h3.5l4.5 4z" />
              <path d="m16 9 5 5M21 9l-5 5" />
            </>
          ) : (
            <>
              <path d="M11 5 6.5 9H3v6h3.5l4.5 4z" />
              <path d="M15 8.5a5 5 0 0 1 0 7M18 5.5a9 9 0 0 1 0 13" />
            </>
          )}
        </svg>
      </button>
    </>
  );
}
