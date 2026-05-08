"use client";

import { useEffect, useRef } from "react";

export function HoverSound() {
  const contextRef = useRef<AudioContext | null>(null);
  const enabledRef = useRef(false);

  useEffect(() => {
    function enable() {
      enabledRef.current = true;
      contextRef.current ??= new AudioContext();
    }

    function play(event: Event) {
      if (!enabledRef.current) return;
      const target = event.target as HTMLElement;
      if (!target.closest("a,button")) return;
      const context = contextRef.current;
      if (!context) return;

      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = 720;
      gain.gain.setValueAtTime(0.0001, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.025, context.currentTime + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.07);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start();
      oscillator.stop(context.currentTime + 0.08);
    }

    window.addEventListener("pointerdown", enable, { once: true });
    window.addEventListener("pointerover", play);
    return () => {
      window.removeEventListener("pointerdown", enable);
      window.removeEventListener("pointerover", play);
      contextRef.current?.close();
    };
  }, []);

  return null;
}
