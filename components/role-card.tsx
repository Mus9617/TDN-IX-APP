"use client";

import Image from "next/image";
import { ChevronDown, Maximize2, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { MediaVisual } from "@/components/media-visual";
import { cn } from "@/lib/utils";

type RoleCardProps = {
  name: string;
  type: string;
  description: string;
  image?: string;
  details?: string[];
  duties: string[];
  rates: string[];
  accent: string;
};

const accentMap: Record<string, string> = {
  toxic: "text-toxic border-toxic/35 shadow-toxic",
  cyan: "text-reactor border-reactor/35 shadow-cyan",
  alert: "text-alert border-alert/35 shadow-alert",
  steel: "text-steel border-steel/35"
};

export function RoleCard({ name, type, description, image, details = [], duties, rates, accent }: RoleCardProps) {
  const [open, setOpen] = useState(false);
  const [imageOpen, setImageOpen] = useState(false);
  const canOpenImage = image?.startsWith("/");

  return (
    <>
      <Card className="group overflow-hidden p-6 transition duration-500 hover:-translate-y-1">
        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          {image ? (
            canOpenImage ? (
              <button
                className="group/image relative block text-left"
                onClick={() => setImageOpen(true)}
                aria-label={`Ampliar imagen de ${name}`}
              >
                <MediaVisual id={image} className="min-h-72 lg:min-h-full" />
                <span className="absolute right-4 top-4 flex items-center gap-2 rounded-sm border border-toxic/30 bg-black/55 px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-toxic transition group-hover/image:border-toxic group-hover/image:bg-toxic/10">
                  <Maximize2 className="h-4 w-4" />
                  Ampliar
                </span>
              </button>
            ) : (
              <MediaVisual id={image} className="min-h-72 lg:min-h-full" />
            )
          ) : null}
          <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
            <div>
              <p className={cn("font-display text-xs uppercase tracking-[0.28em]", accentMap[accent])}>{type}</p>
              <h3 className="mt-3 font-display text-3xl font-black uppercase tracking-[0.08em] text-white">{name}</h3>
              <p className="mt-4 max-w-3xl leading-7 text-steel">{description}</p>
            </div>
            <button
              onClick={() => setOpen((value) => !value)}
              className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border bg-black/30 transition", accentMap[accent])}
              aria-label={`Expandir ${name}`}
            >
              <ChevronDown className={cn("h-5 w-5 transition", open && "rotate-180")} />
            </button>
          </div>
        </div>

        <motion.div
          initial={false}
          animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
          className="overflow-hidden"
        >
          <div className="mt-6 grid gap-5 border-t border-white/10 pt-6 lg:grid-cols-[1fr_1fr]">
            {details.length ? (
              <div className="lg:col-span-2">
                <p className="font-display text-sm uppercase tracking-[0.22em] text-white">Descripcion ampliada</p>
                <div className="mt-4 grid gap-3 text-steel">
                  {details.map((item) => (
                    <p key={item} className="border-l border-toxic/25 bg-black/20 py-2 pl-3 leading-7">{item}</p>
                  ))}
                </div>
              </div>
            ) : null}
            <div>
              <p className="font-display text-sm uppercase tracking-[0.22em] text-toxic">Funciones</p>
              <ul className="mt-4 grid gap-2 text-steel">
                {duties.map((item) => (
                  <li key={item} className="border-l border-white/10 pl-3">{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-display text-sm uppercase tracking-[0.22em] text-reactor">Tarifas / condiciones</p>
              <ul className="mt-4 grid gap-2 text-steel">
                {rates.map((item) => (
                  <li key={item} className="border-l border-white/10 pl-3">{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </Card>

      <AnimatePresence>
        {imageOpen && image && canOpenImage ? (
          <motion.div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/92 p-4 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setImageOpen(false)}
          >
            <button
              className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-sm border border-white/15 bg-black/50 text-steel transition hover:border-alert/50 hover:text-alert"
              onClick={() => setImageOpen(false)}
              aria-label="Cerrar imagen ampliada"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.div
              className="relative h-[88vh] w-[94vw] max-w-7xl overflow-hidden rounded-sm border border-toxic/25 bg-black shadow-toxic"
              initial={{ scale: 0.96, y: 18 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.98, y: 12 }}
              onClick={(event) => event.stopPropagation()}
            >
              <Image src={image} alt={name} fill sizes="94vw" className="object-contain" />
              <div className="pointer-events-none absolute inset-0 bg-grid-scan bg-[size:42px_42px] opacity-10" />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
