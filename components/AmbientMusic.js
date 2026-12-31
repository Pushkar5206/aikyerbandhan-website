"use client";

import { useEffect, useRef, useState } from "react";

export default function AmbientMusic() {
  const [muted, setMuted] = useState(true);
  const contextRef = useRef(null);
  const gainRef = useRef(null);
  const nodesRef = useRef([]);
  const timerRef = useRef(null);
  const phraseRef = useRef(0);

  const createReverb = (context) => {
    const length = context.sampleRate * 2.4;
    const impulse = context.createBuffer(2, length, context.sampleRate);
    for (let channel = 0; channel < 2; channel += 1) {
      const data = impulse.getChannelData(channel);
      for (let i = 0; i < length; i += 1) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2.8);
      }
    }
    const convolver = context.createConvolver();
    convolver.buffer = impulse;
    return convolver;
  };

  const playSitarNote = (context, destination, frequency, startTime, duration = 2.4) => {
    const partials = [
      { ratio: 1, gain: 0.055 },
      { ratio: 2.01, gain: 0.026 },
      { ratio: 3.98, gain: 0.018 },
      { ratio: 5.91, gain: 0.012 },
      { ratio: 7.93, gain: 0.008 },
      { ratio: 10.2, gain: 0.005 },
    ];
    const noteGain = context.createGain();
    const filter = context.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(3100, startTime);
    filter.frequency.exponentialRampToValueAtTime(1050, startTime + duration);
    filter.Q.setValueAtTime(1.1, startTime);
    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.exponentialRampToValueAtTime(0.12, startTime + 0.025);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    filter.connect(noteGain);
    noteGain.connect(destination);

    partials.forEach(({ ratio, gain }, index) => {
      const oscillator = context.createOscillator();
      const partialGain = context.createGain();
      oscillator.type = index === 0 ? "triangle" : "sine";
      oscillator.frequency.setValueAtTime(frequency * ratio, startTime);
      oscillator.detune.setValueAtTime(index % 2 ? 7 : -5, startTime);
      partialGain.gain.setValueAtTime(gain, startTime);
      oscillator.connect(partialGain);
      partialGain.connect(filter);
      oscillator.start(startTime);
      oscillator.stop(startTime + duration + 0.1);
      nodesRef.current.push(oscillator, partialGain);
    });
  };

  const createDivineRaga = () => {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return null;

    const context = new AudioContext();
    const masterGain = context.createGain();
    const reverb = createReverb(context);
    const wetGain = context.createGain();
    const dryGain = context.createGain();
    const compressor = context.createDynamicsCompressor();

    masterGain.gain.setValueAtTime(0.0001, context.currentTime);
    wetGain.gain.setValueAtTime(0.22, context.currentTime);
    dryGain.gain.setValueAtTime(0.72, context.currentTime);
    compressor.threshold.setValueAtTime(-24, context.currentTime);
    compressor.knee.setValueAtTime(18, context.currentTime);
    compressor.ratio.setValueAtTime(4, context.currentTime);

    masterGain.connect(dryGain);
    masterGain.connect(reverb);
    reverb.connect(wetGain);
    dryGain.connect(compressor);
    wetGain.connect(compressor);
    compressor.connect(context.destination);

    const tanpuraFrequences = [136.1, 204.15, 272.2, 408.3];
    tanpuraFrequences.forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      const voiceGain = context.createGain();
      oscillator.type = index % 2 ? "triangle" : "sine";
      oscillator.frequency.setValueAtTime(frequency, context.currentTime);
      oscillator.detune.setValueAtTime(index % 2 ? 3 : -3, context.currentTime);
      voiceGain.gain.setValueAtTime(index === 0 ? 0.018 : 0.009, context.currentTime);
      oscillator.connect(voiceGain);
      voiceGain.connect(masterGain);
      oscillator.start();
      nodesRef.current.push(oscillator, voiceGain);
    });

    const lfo = context.createOscillator();
    const lfoGain = context.createGain();
    lfo.frequency.setValueAtTime(0.055, context.currentTime);
    lfoGain.gain.setValueAtTime(0.004, context.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(masterGain.gain);
    lfo.start();
    nodesRef.current.push(lfo, lfoGain);

    contextRef.current = context;
    gainRef.current = masterGain;

    const yamanScale = [220, 246.94, 277.18, 329.63, 369.99, 415.3, 466.16, 440];
    const phrase = [0, 3, 4, 6, 7, 6, 4, 3, 2, 1, 0, 4, 3, 0];
    const schedulePhrase = () => {
      const now = context.currentTime + 0.05;
      phrase.forEach((scaleIndex, index) => {
        const octave = index === 11 || index === 12 ? 2 : 1;
        playSitarNote(context, masterGain, yamanScale[scaleIndex] * octave, now + index * 0.72, 2.15);
      });
      phraseRef.current = (phraseRef.current + 1) % 2;
      timerRef.current = window.setTimeout(schedulePhrase, phrase.length * 720 + 1700);
    };
    schedulePhrase();

    return context;
  };

  const toggleMusic = async () => {
    let context = contextRef.current;
    if (!context) context = createDivineRaga();
    if (!context || !gainRef.current) return;

    if (context.state === "suspended") await context.resume();
    const now = context.currentTime;
    const gain = gainRef.current.gain;
    gain.cancelScheduledValues(now);

    if (muted) {
      gain.setValueAtTime(Math.max(gain.value, 0.0001), now);
      gain.exponentialRampToValueAtTime(0.13, now + 1.2);
      setMuted(false);
    } else {
      gain.setValueAtTime(Math.max(gain.value, 0.0001), now);
      gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
      setMuted(true);
    }
  };

  useEffect(() => () => {
    window.clearTimeout(timerRef.current);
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
  );
}
