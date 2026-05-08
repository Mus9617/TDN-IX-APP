import Image from "next/image";
import { cn } from "@/lib/utils";

const labels: Record<string, string> = {
  "alien-rift": "Brecha biologica",
  "red-zone": "Zona roja",
  "faction-market": "Mercado de facciones",
  "premium-house": "Residencia premium",
  "premium-bunker": "Refugio reforzado",
  "blacksite-skin": "Operador blacksite",
  "queue-priority": "Canal prioritario",
  vehicle: "Vehiculo preparado",
  "support-pack": "Apoyo servidor",
  "bio-farm": "Granja biologica",
  mining: "Extraccion minera",
  distillery: "Destileria",
  bitcoin: "Nodo criptografico",
  atm: "Cajero comprometido",
  koth: "King of the Hill",
  "weapon-sale": "Arsenal clandestino",
  "p2p-trader": "Trader P2P",
  albums: "Albumes",
  restricted: "Zona restringida"
};

export function MediaVisual({ id, className, showLabel = true }: { id: string; className?: string; showLabel?: boolean }) {
  const isPublicImage = id.startsWith("/");
  const isAnimatedGif = id.toLowerCase().endsWith(".gif");

  return (
    <div className={cn("alien-media relative min-h-56 overflow-hidden rounded-sm border border-white/10", className)}>
      {isPublicImage ? (
        <Image
          src={id}
          alt={labels[id] ?? "Archivo visual"}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
          unoptimized={isAnimatedGif}
        />
      ) : (
        <>
          <div className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-toxic/30 shadow-toxic" />
          <div className="absolute left-[18%] top-[18%] h-24 w-24 rounded-full border border-reactor/20" />
          <div className="absolute bottom-[14%] right-[14%] h-20 w-20 rounded-full border border-alert/20" />
        </>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-void via-void/35 to-transparent" />
      <div className="absolute inset-0 bg-grid-scan bg-[size:34px_34px] opacity-25" />
      {showLabel ? (
        <div className="absolute inset-x-5 bottom-5">
          <p className="font-display text-xs uppercase tracking-[0.3em] text-toxic/80">Archivo visual</p>
          <p className="mt-2 font-display text-xl font-bold uppercase tracking-[0.12em] text-white">{labels[id] ?? (isPublicImage ? id.split("/").pop()?.replace(/\.[^/.]+$/, "") : id)}</p>
        </div>
      ) : null}
    </div>
  );
}
