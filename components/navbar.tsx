"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, Plug, Radio } from "lucide-react";
import { useState } from "react";
import { navItems } from "@/data/site";
import { serverConfig } from "@/lib/constants";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-40 border-b border-white/10 bg-void/70 backdrop-blur-xl">
      <nav className="container-shell flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/tdn-logo.png" alt="Tierra de Nadie" width={44} height={44} className="rounded-full object-cover" priority />
          <div className="leading-none">
            <p className="font-display text-sm font-bold uppercase tracking-[0.22em] text-white">Tierra de Nadie</p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-toxic">Temporada IX</p>
          </div>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="px-3 py-2 text-xs font-bold uppercase tracking-[0.16em] text-steel transition hover:text-white">
              {item.label}
            </Link>
          ))}
          <Link href={serverConfig.discordUrl} className="px-3 py-2 text-xs font-bold uppercase tracking-[0.16em] text-steel transition hover:text-white">
            Discord
          </Link>
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Button asChild variant="outline" size="sm">
            <Link href="/estado"><Radio className="h-4 w-4" /> Estado</Link>
          </Button>
          <Button asChild size="sm">
            <Link href={serverConfig.connectUrl}><Plug className="h-4 w-4" /> Conectar</Link>
          </Button>
        </div>

        <button className="lg:hidden" aria-label="Abrir menu" onClick={() => setOpen((value) => !value)}>
          <Menu className="h-7 w-7 text-toxic" />
        </button>
      </nav>
      {open ? (
        <div className="container-shell pb-5 lg:hidden">
          <div className="glass-panel grid gap-2 p-4">
            {[...navItems, { label: "Discord", href: serverConfig.discordUrl }, { label: "Conectar", href: serverConfig.connectUrl }].map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="border-b border-white/10 px-2 py-3 text-sm font-bold uppercase tracking-[0.18em] text-white last:border-0">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
