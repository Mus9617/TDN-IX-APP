import { ClipCard, GalleryImageCard } from "@/components/gallery-card";
import { SectionHeading } from "@/components/section-heading";
import { galleryClips, galleryImages } from "@/data/site";

export default function GaleriaPage() {
  return (
    <section className="section-pad pt-36">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Galeria"
          title="Archivos de la comunidad"
          description="Clips, capturas y momentos de Tierra de Nadie. Una zona para guardar las mejores jugadas, escenas raras y recuerdos de temporada."
        />

        <div className="mb-14">
          <h2 className="mb-5 font-display text-2xl font-bold uppercase tracking-[0.12em] text-alert">Clips</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {galleryClips.map((clip) => (
              <ClipCard key={clip.url} {...clip} />
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-5 font-display text-2xl font-bold uppercase tracking-[0.12em] text-toxic">Imagenes</h2>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {galleryImages.map((item) => (
              <GalleryImageCard key={item.image} {...item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
