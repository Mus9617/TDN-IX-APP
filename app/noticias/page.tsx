import { NewsCard } from "@/components/news-card";
import { SectionHeading } from "@/components/section-heading";
import { news } from "@/data/site";

export default function NoticiasPage() {
  return (
    <section className="section-pad pt-36">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Noticias"
          title="Archivo de transmisiones"
          description="Comunicados de temporada, cambios de servidor y senales interceptadas desde Banov."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {news.map((item) => <NewsCard key={item.title} {...item} />)}
        </div>
      </div>
    </section>
  );
}
