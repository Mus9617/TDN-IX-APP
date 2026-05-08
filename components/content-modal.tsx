"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { MediaVisual } from "@/components/media-visual";

export function toEmbedUrl(url?: string) {
  if (!url) return null;
  const parsed = new URL(url);
  const id = parsed.hostname.includes("youtu.be") ? parsed.pathname.slice(1) : parsed.searchParams.get("v");
  return id ? `https://www.youtube.com/embed/${id}` : null;
}

export function ContentModal({
  open,
  onClose,
  title,
  eyebrow,
  description,
  content = [],
  image,
  images,
  videoUrl
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow: string;
  description: string;
  content?: string[];
  image?: string;
  images?: string[];
  videoUrl?: string;
}) {
  const [imageOpen, setImageOpen] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);
  const embedUrl = toEmbedUrl(videoUrl);
  const fallbackImage = image ?? images?.[0] ?? "alien-rift";
  const gallery = Array.from(new Set([image, ...(images ?? [])].filter(Boolean))) as string[];
  if (!gallery.length) {
    gallery.push(fallbackImage);
  }
  const currentImage = gallery[imageIndex] ?? fallbackImage;
  const hasGallery = gallery.length > 1;
  const canOpenImage = currentImage.startsWith("/");

  useEffect(() => {
    if (open) {
      setImageIndex(0);
      setImageOpen(false);
    }
  }, [open]);

  function previousImage() {
    setImageIndex((value) => (value === 0 ? gallery.length - 1 : value - 1));
  }

  function nextImage() {
    setImageIndex((value) => (value + 1) % gallery.length);
  }

  return (
    <>
      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[90] grid place-items-center bg-black/78 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          >
            <motion.article
              className="glass-panel holo-border clip-corners max-h-[88vh] w-full max-w-4xl overflow-y-auto"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.28 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-void/85 p-4 backdrop-blur-xl">
                <p className="font-display text-xs font-bold uppercase tracking-[0.28em] text-toxic">{eyebrow}</p>
                <button
                  className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/10 bg-black/35 text-steel transition hover:border-alert/50 hover:text-alert"
                  onClick={onClose}
                  aria-label="Cerrar modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {embedUrl ? (
                <iframe
                  className="aspect-video w-full border-0"
                  src={embedUrl}
                  title={title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                />
              ) : canOpenImage ? (
                <div className="relative">
                  <button
                    className="group relative block w-full text-left"
                    onClick={() => setImageOpen(true)}
                    aria-label={`Abrir imagen de ${title} en grande`}
                  >
                    <MediaVisual id={currentImage} className="min-h-[320px] rounded-none border-0" />
                    <span className="absolute right-5 top-5 flex items-center gap-2 rounded-sm border border-toxic/30 bg-black/55 px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-toxic opacity-90 transition group-hover:border-toxic group-hover:bg-toxic/10">
                      <Maximize2 className="h-4 w-4" />
                      Ampliar
                    </span>
                  </button>
                  {hasGallery ? (
                    <>
                      <button
                        className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm border border-white/15 bg-black/60 text-white backdrop-blur transition hover:border-toxic hover:text-toxic"
                        onClick={previousImage}
                        aria-label="Imagen anterior"
                      >
                        <ChevronLeft className="h-6 w-6" />
                      </button>
                      <button
                        className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm border border-white/15 bg-black/60 text-white backdrop-blur transition hover:border-toxic hover:text-toxic"
                        onClick={nextImage}
                        aria-label="Imagen siguiente"
                      >
                        <ChevronRight className="h-6 w-6" />
                      </button>
                      <div className="absolute bottom-5 right-5 rounded-sm border border-white/10 bg-black/60 px-3 py-2 font-display text-xs font-bold uppercase tracking-[0.18em] text-steel">
                        {imageIndex + 1}/{gallery.length}
                      </div>
                    </>
                  ) : null}
                </div>
              ) : (
                <MediaVisual id={currentImage} className="min-h-[320px] rounded-none border-0" />
              )}
              <div className="p-6 md:p-8">
                <h2 className="font-display text-3xl font-black uppercase tracking-[0.08em] text-white md:text-5xl">{title}</h2>
                <p className="mt-5 text-lg leading-8 text-steel">{description}</p>
                <div className="mt-7 grid gap-4">
                  {content.map((paragraph) => (
                    <p key={paragraph} className="border-l border-toxic/30 bg-black/20 py-2 pl-4 leading-8 text-steel">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </motion.article>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {open && imageOpen && canOpenImage ? (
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
              <Image src={currentImage} alt={title} fill sizes="94vw" className="object-contain" />
              <div className="pointer-events-none absolute inset-0 bg-grid-scan bg-[size:42px_42px] opacity-10" />
              {hasGallery ? (
                <>
                  <button
                    className="absolute left-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-sm border border-white/15 bg-black/60 text-white backdrop-blur transition hover:border-toxic hover:text-toxic"
                    onClick={previousImage}
                    aria-label="Imagen anterior ampliada"
                  >
                    <ChevronLeft className="h-7 w-7" />
                  </button>
                  <button
                    className="absolute right-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-sm border border-white/15 bg-black/60 text-white backdrop-blur transition hover:border-toxic hover:text-toxic"
                    onClick={nextImage}
                    aria-label="Imagen siguiente ampliada"
                  >
                    <ChevronRight className="h-7 w-7" />
                  </button>
                  <div className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-sm border border-white/10 bg-black/65 px-4 py-2 font-display text-xs font-bold uppercase tracking-[0.18em] text-steel">
                    {imageIndex + 1}/{gallery.length}
                  </div>
                </>
              ) : null}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
