"use client";

import Link from "next/link";
import { ExternalLink, ShoppingCart } from "lucide-react";
import admin from "@/data/admin.json";
import { serverConfig } from "@/lib/constants";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MediaVisual } from "@/components/media-visual";

type ProductCardProps = {
  name: string;
  description: string;
  price: string;
  image: string;
  details?: string[];
  canvaUrl?: string;
  discordBoost?: boolean;
};

export function ProductCard({ name, description, price, image, details = [], canvaUrl, discordBoost }: ProductCardProps) {
  const purchaseUrl = discordBoost ? serverConfig.discordUrl : serverConfig.paypalUrl;
  const purchaseLabel = discordBoost ? "Ir a Discord" : "Comprar";

  return (
    <Card className="group flex h-full flex-col overflow-hidden transition duration-500 hover:-translate-y-1 hover:shadow-cyan">
      <MediaVisual id={image} className="min-h-64 rounded-none border-0" />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl font-bold uppercase tracking-[0.08em] text-white">{name}</h3>
        <p className="mt-3 leading-7 text-steel">{description}</p>
        {details.length ? (
          <ul className="mt-4 grid gap-2 text-sm leading-6 text-steel">
            {details.map((item) => (
              <li key={item} className="border-l border-toxic/25 pl-3">{item}</li>
            ))}
          </ul>
        ) : null}
        <div className="mt-auto flex flex-col gap-3 border-t border-white/10 pt-5">
          <div className="flex items-center justify-between gap-4">
            <span className="font-display text-xl font-black uppercase tracking-[0.12em] text-toxic">{price}</span>
            <Button asChild size="sm">
              <Link href={purchaseUrl} target="_blank" rel="noreferrer">
                <ShoppingCart className="h-4 w-4" /> {purchaseLabel}
              </Link>
            </Button>
          </div>
          {canvaUrl ? (
            <Button asChild variant="outline" size="sm">
              <Link href={canvaUrl} target="_blank" rel="noreferrer">
                <ExternalLink className="h-4 w-4" /> Ver catalogo
              </Link>
            </Button>
          ) : null}
        </div>
        {discordBoost ? (
          <p className="mt-4 text-sm leading-6 text-steel/80">La mejora se realiza desde Discord. Entra al servidor y usa el sistema de mejoras de Discord.</p>
        ) : (
          <>
            <p className="mt-4 text-sm font-semibold text-white">{admin.paypalInstruction}</p>
            <p className="mt-2 text-sm leading-6 text-steel/80">{admin.ticketInstruction}</p>
          </>
        )}
      </div>
    </Card>
  );
}
