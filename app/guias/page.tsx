import { GuideCard } from "@/components/guide-card";
import { KothSection } from "@/components/koth-section";
import { SectionHeading } from "@/components/section-heading";
import { guides } from "@/data/site";

export default function GuiasPage() {
  return (
    <>
      <section className="section-pad pt-36">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Guias"
            title="Manual de supervivencia"
            description="Videos, rutas y procedimientos para trabajar, comerciar y sobrevivir sin romper la inmersion del servidor."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {guides.map((item) => <GuideCard key={item.title} {...item} />)}
          </div>
        </div>
      </section>
      <KothSection />
    </>
  );
}
