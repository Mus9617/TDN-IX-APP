import Image from "next/image";
import Link from "next/link";
import { footerLinks } from "@/data/site";
import { serverConfig } from "@/lib/constants";
import { ServerStatusPanel } from "@/components/server-status-panel";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/40 py-12">
      <div className="container-shell grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-4">
            <Image src="/tdn-logo.png" alt="Tierra de Nadie" width={64} height={64} className="rounded-full object-cover" />
            <div>
              <h2 className="font-display text-2xl font-bold uppercase tracking-[0.18em] text-white">Tierra de Nadie</h2>
              <p className="text-sm uppercase tracking-[0.22em] text-toxic">ESP PVE/PVP | Banov</p>
            </div>
          </div>
          <p className="mt-6 max-w-xl text-steel">
            Laboratorio abandonado, senal militar interceptada y supervivencia postapocaliptica para la Temporada IX.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {footerLinks.map((link) => (
              <Link key={`${link.label}-${link.href}`} href={link.href} className="text-xs font-bold uppercase tracking-[0.18em] text-steel hover:text-toxic">
                {link.label}
              </Link>
            ))}
          </div>
          <p className="mt-8 text-xs uppercase tracking-[0.16em] text-steel/70">
            Copyright {new Date().getFullYear()} {serverConfig.name}. Proyecto preparado para Vercel.
          </p>
        </div>
        <ServerStatusPanel compact />
      </div>
    </footer>
  );
}
