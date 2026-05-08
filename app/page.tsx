import Link from "next/link";
import { Biohazard, Cpu, MapPinned, ShieldAlert } from "lucide-react";
import { Hero } from "@/components/hero";
import { KothSection } from "@/components/koth-section";
import { MotionShell } from "@/components/motion-shell";
import { NewsCard } from "@/components/news-card";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { mapIntel, news, products } from "@/data/site";

export default function Home() {
  return (
    <>
      <Hero />

      <section className="section-pad">
        <div className="container-shell">
          <MotionShell>
            <SectionHeading
              eyebrow="Lore IX"
              title="La invasion no cayo del cielo. Desperto bajo Banov."
              description="Los laboratorios sellados vuelven a emitir energia. Las facciones buscan control, los mutantes ocupan rutas antiguas y cada superviviente decide si comerciar, huir o entrar en la zona roja."
            />
          </MotionShell>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { title: "Horror biologico", text: "Mutaciones, contaminacion y presencia organica imposible en instalaciones olvidadas.", icon: Biohazard },
              { title: "Tecnologia abandonada", text: "Antenas, nodos y maquinaria que aun responde a protocolos desconocidos.", icon: Cpu },
              { title: "Supervivencia PVE/PVP", text: "Progresion social, zonas de conflicto y eventos con riesgo controlado.", icon: ShieldAlert }
            ].map((item) => (
              <MotionShell key={item.title}>
                <Card className="h-full p-6">
                  <item.icon className="mb-5 h-8 w-8 text-toxic" />
                  <h3 className="font-display text-xl font-bold uppercase tracking-[0.12em] text-white">{item.title}</h3>
                  <p className="mt-4 leading-7 text-steel">{item.text}</p>
                </Card>
              </MotionShell>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-black/25">
        <div className="container-shell grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <MotionShell>
            <div className="alien-media min-h-[420px] overflow-hidden rounded-sm border border-toxic/20 shadow-toxic">
              <div className="h-full min-h-[420px] bg-grid-scan bg-[size:42px_42px] p-8">
                <MapPinned className="h-12 w-12 text-toxic" />
                <p className="mt-40 font-display text-6xl font-black uppercase tracking-[0.14em] text-white">{mapIntel.title}</p>
                <p className="mt-3 text-sm uppercase tracking-[0.26em] text-reactor">{mapIntel.subtitle}</p>
              </div>
            </div>
          </MotionShell>
          <MotionShell>
            <SectionHeading eyebrow="Mapa actual" title="Banov contaminado" description={mapIntel.description} />
            <div className="grid gap-3 sm:grid-cols-2">
              {mapIntel.bullets.map((item) => (
                <div key={item} className="border border-white/10 bg-black/25 p-4 text-steel">{item}</div>
              ))}
            </div>
          </MotionShell>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-shell">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading eyebrow="Noticias" title="Transmisiones recientes" />
            <Button asChild variant="outline"><Link href="/noticias">Ver noticias</Link></Button>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {news.map((item) => <NewsCard key={item.title} {...item} />)}
          </div>
        </div>
      </section>

      <KothSection />

      <section className="section-pad">
        <div className="container-shell">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading eyebrow="Tienda" title="Apoyo premium" description="Cada compra abre PayPal manualmente. La entrega ingame se gestiona por ticket con captura del pago." />
            <Button asChild variant="outline"><Link href="/tienda">Abrir tienda</Link></Button>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {products.slice(0, 3).map((item) => <ProductCard key={item.name} {...item} />)}
          </div>
        </div>
      </section>
    </>
  );
}
