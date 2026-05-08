import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { products } from "@/data/site";

const categories = ["Casas Premium", "Skins", "Prioridad de Cola", "Vehiculos", "Varios"];

export default function TiendaPage() {
  return (
    <section className="section-pad pt-36">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Tienda"
          title="Suministros premium"
          description="Checkout manual mediante PayPal. Envia el pago como Amigos y Familiares y abre ticket con captura para recibir el producto ingame."
        />
        <div className="space-y-14">
          {categories.map((category) => (
            <div key={category}>
              <h2 className="mb-5 font-display text-2xl font-bold uppercase tracking-[0.12em] text-toxic">{category}</h2>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {products.filter((item) => item.category === category).map((item) => <ProductCard key={item.name} {...item} />)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
