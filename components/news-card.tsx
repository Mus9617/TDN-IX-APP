"use client";

import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { ContentModal } from "@/components/content-modal";
import { Card } from "@/components/ui/card";
import { MediaVisual } from "@/components/media-visual";
import { formatDate } from "@/lib/utils";

type NewsCardProps = {
  title: string;
  category: string;
  date: string;
  description: string;
  image?: string;
  images?: string[];
  content?: string[];
};

export function NewsCard({ title, category, date, description, image, images, content }: NewsCardProps) {
  const [open, setOpen] = useState(false);
  const previewImage = image ?? images?.[0] ?? "alien-rift";

  return (
    <>
      <Card className="group h-full overflow-hidden transition duration-500 hover:-translate-y-1 hover:shadow-toxic">
        <MediaVisual id={previewImage} className="rounded-none border-0" />
        <div className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs uppercase tracking-[0.18em] text-steel">
            <span className="text-toxic">{category}</span>
            <span>{formatDate(date)}</span>
          </div>
          <h3 className="mt-4 font-display text-2xl font-bold uppercase tracking-[0.08em] text-white">{title}</h3>
          <p className="mt-3 leading-7 text-steel">{description}</p>
          <button
            className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-reactor transition group-hover:text-toxic"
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
        eyebrow={`${category} | ${formatDate(date)}`}
        description={description}
        content={content}
        image={previewImage}
        images={images}
      />
    </>
  );
}
