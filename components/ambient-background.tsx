"use client";

import { useEffect } from "react";

export function AmbientBackground() {
  useEffect(() => {
    function onMove(event: MouseEvent) {
      document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`);
    }

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-metal-noise opacity-80" />
      <div className="absolute left-[-12%] top-[8%] h-[38rem] w-[38rem] rounded-full bg-toxic/10 blur-3xl animate-fog" />
      <div className="absolute right-[-18%] top-[18%] h-[34rem] w-[34rem] rounded-full bg-reactor/10 blur-3xl animate-fog [animation-delay:-6s]" />
      <div className="absolute bottom-[-22%] left-[32%] h-[30rem] w-[30rem] rounded-full bg-alert/10 blur-3xl animate-fog [animation-delay:-11s]" />
      <div className="absolute inset-0 bg-grid-scan bg-[size:48px_48px] opacity-30" />
      <div className="absolute left-0 right-0 top-0 h-1/2 -translate-y-full bg-gradient-to-b from-transparent via-toxic/10 to-transparent animate-scan" />
    </div>
  );
}
