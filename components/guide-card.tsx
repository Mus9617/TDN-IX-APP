"use client";

import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { ContentModal, toEmbedUrl } from "@/components/content-modal";
import { Card } from "@/components/ui/card";
import { MediaVisual } from "@/components/media-visual";

type GuideCardProps = {
  title: string;
  description: string;
  image?: string;
  images?: string[];
  videoUrl?: string;
  content?: string[];
};

export function GuideCard({ title, description, image, images, videoUrl, content }: GuideCardProps) {
  const [open, setOpen] = useState(false);
  const embedUrl = toEmbedUrl(videoUrl);
  const previewImage = image ?? images?.[0] ?? "alien-rift";

  return (
    <>
      <Card className="overflow-hidden transition duration-500 hover:-translate-y-1 hover:shadow-toxic">
        {embedUrl ? (
          <iframe
            className="aspect-video w-full border-0"
            src={embedUrl}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
          />
        ) : (
          <MediaVisual id={previewImage} className="rounded-none border-0" />
        )}
        <div className="p-6">
          <p className="font-display text-xs uppercase tracking-[0.28em] text-toxic">{embedUrl ? "Video operativo" : "Guia textual"}</p>
          <h3 className="mt-3 font-display text-2xl font-bold uppercase tracking-[0.08em] text-white">{title}</h3>
          <p className="mt-3 leading-7 text-steel">{description}</p>
          <button
            className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-reactor transition hover:text-toxic"
            onClick={() => setOpen(true)}
          >
            Leer mas <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </Card>
      <ContentModal
        open={open}
        onClose={() => setOpen(false)}
        title={title}
        eyebrow={embedUrl ? "Video operativo" : "Guia ampliada"}
        description={description}
        content={content}
        image={previewImage}
        images={images}
        videoUrl={videoUrl}
      />
    </>
  );
}
