"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export function CinematicLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1150);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-void"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative grid place-items-center">
            <div className="absolute h-64 w-64 rounded-full border border-toxic/30 animate-pulseGlow" />
            <Image src="/tdn-logo.png" alt="Tierra de Nadie" width={168} height={168} className="rounded-full object-cover shadow-toxic" priority />
            <p className="mt-8 font-display text-xs uppercase tracking-[0.42em] text-toxic">Interceptando senal IX</p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
