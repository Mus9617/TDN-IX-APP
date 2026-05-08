import Link from "next/link";
import Image from "next/image";
import { Disc3, Plug } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ServerStatusPanel } from "@/components/server-status-panel";
import { serverConfig } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-28">
      <div className="absolute inset-0 -z-10 alien-media opacity-70" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-void/20 via-void/50 to-void" />
      <div className="container-shell grid min-h-[calc(100vh-7rem)] items-center gap-10 py-16 lg:grid-cols-[1.05fr_.95fr]">
        <div>
          <div className="mb-8 inline-flex items-center gap-3 border border-toxic/25 bg-black/35 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-toxic">
            Senal militar interceptada | Banov
          </div>
          <h1 className="font-display text-5xl font-black uppercase leading-[0.95] tracking-[0.08em] text-white md:text-7xl xl:text-8xl">
            Tierra de Nadie
          </h1>
          <p className="mt-4 font-display text-2xl font-bold uppercase tracking-[0.16em] text-toxic md:text-4xl">
            Temporada IX - Invasion
          </p>
          <p className="mt-6 max-w-2xl text-xl leading-9 text-steel">
            Sobrevive entre mutaciones, facciones y horrores desconocidos en Banov.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href={serverConfig.connectUrl}><Plug className="h-5 w-5" /> Conectar al servidor</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href={serverConfig.discordUrl}><Disc3 className="h-5 w-5" /> Entrar al Discord</Link>
            </Button>
          </div>
        </div>
        <div className="space-y-5">
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute inset-0 rounded-full bg-toxic/20 blur-3xl" />
            <Image src="/tdn-logo.png" alt="Logo Tierra de Nadie" width={420} height={420} className="relative mx-auto rounded-full object-cover shadow-toxic" priority />
          </div>
          <ServerStatusPanel compact />
        </div>
      </div>
    </section>
  );
}
