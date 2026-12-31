"use client";

import { useEffect, useRef, useState } from "react";

export default function AmbientMusic() {
  const [muted, setMuted] = useState(true);
  const contextRef = useRef(null);
  const gainRef = useRef(null);
  const nodesRef = useRef([]);

  const createAmbientDrone = () => {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return null;

    const context = new AudioContext();
    const masterGain = context.createGain();
    const filter = context.createBiquadFilter();
    const compressor = context.createDynamicsCompressor();
    const frequencies = [136.1, 204.15, 272.2, 408.3];

    masterGain.gain.setValueAtTime(0.0001, context.currentTime);
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(850, context.currentTime);
    filter.Q.setValueAtTime(0.7, context.currentTime);
    compressor.threshold.setValueAtTime(-24, context.currentTime);
    compressor.knee.setValueAtTime(18, context.currentTime);
    compressor.ratio.setValueAtTime(4, context.currentTime);

    masterGain.connect(filter);
    filter.connect(compressor);
    compressor.connect(context.destination);

    const nodes = [];
    frequencies.forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      const voiceGain = context.createGain();
      oscillator.type = index % 2 ? "triangle" : "sine";
      oscillator.frequency.setValueAtTime(frequency, context.currentTime);
      oscillator.detune.setValueAtTime(index % 2 ? 4 : -4, context.currentTime);
      voiceGain.gain.setValueAtTime(index === 0 ? 0.07 : 0.035, context.currentTime);
      oscillator.connect(voiceGain);
      voiceGain.connect(masterGain);
      oscillator.start();
      nodes.push(oscillator, voiceGain);
    });

    const lfo = context.createOscillator();
    const lfoGain = context.createGain();
    lfo.frequency.setValueAtTime(0.08, context.currentTime);
    lfoGain.gain.setValueAtTime(0.012, context.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(masterGain.gain);
    lfo.start();
    nodes.push(lfo, lfoGain);

    contextRef.current = context;
    gainRef.current = masterGain;
    nodesRef.current = nodes;
    return context;
  };

  const toggleMusic = async () => {
    let context = contextRef.current;
    if (!context) context = createAmbientDrone();
    if (!context || !gainRef.current) return;

    if (context.state === "suspended") await context.resume();
    const now = context.currentTime;
    const gain = gainRef.current.gain;
    gain.cancelScheduledValues(now);

    if (muted) {
      gain.setValueAtTime(Math.max(gain.value, 0.0001), now);
      gain.exponentialRampToValueAtTime(0.045, now + 1.2);
      setMuted(false);
    } else {
      gain.setValueAtTime(Math.max(gain.value, 0.0001), now);
      gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
      setMuted(true);
    }
  };

  useEffect(() => () => {
    nodesRef.current.forEach((node) => {
      if (typeof node.stop === "function") node.stop();
      node.disconnect();
    });
    contextRef.current?.close();
  }, []);

  return (
    <button
      className="ambient-music-button"
      type="button"
      aria-label={muted ? "পটভূমি সঙ্গীত চালু করুন" : "পটভূমি সঙ্গীত বন্ধ করুন"}
      aria-pressed={!muted}
      title={muted ? "সঙ্গীত চালু করুন" : "সঙ্গীত বন্ধ করুন"}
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
      <span>{muted ? "সঙ্গীত চালু" : "সঙ্গীত বন্ধ"}</span>
    </button>
  );
}
