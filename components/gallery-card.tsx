import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Film } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function ClipCard({ title, url, description }: { title: string; url: string; description: string }) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden p-6 transition duration-500 hover:-translate-y-1 hover:shadow-alert">
      <div className="grid min-h-52 place-items-center rounded-sm border border-alert/25 bg-alert/10">
        <Film className="h-14 w-14 text-alert" />
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <p className="font-display text-xs uppercase tracking-[0.28em] text-alert">Clip Medal</p>
        <h3 className="mt-3 font-display text-2xl font-bold uppercase tracking-[0.08em] text-white">{title}</h3>
        <p className="mt-3 flex-1 leading-7 text-steel">{description}</p>
        <Button asChild variant="outline" className="mt-6">
          <Link href={url} target="_blank" rel="noreferrer">
            <ExternalLink className="h-4 w-4" /> Ver clip
          </Link>
        </Button>
      </div>
    </Card>
  );
}

export function GalleryImageCard({ title, image }: { title: string; image: string }) {
  return (
    <Card className="group overflow-hidden transition duration-500 hover:-translate-y-1 hover:shadow-cyan">
      <div className="relative min-h-72 overflow-hidden">
        <Image src={image} alt={title} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent" />
        <div className="absolute inset-0 bg-grid-scan bg-[size:36px_36px] opacity-20" />
        <h3 className="absolute bottom-5 left-5 right-5 font-display text-2xl font-black uppercase tracking-[0.08em] text-white">{title}</h3>
      </div>
    </Card>
  );
}
