import { Crosshair, Radio, TimerReset, TriangleAlert } from "lucide-react";
import admin from "@/data/admin.json";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/section-heading";

export function KothSection() {
  return (
    <section className="section-pad border-y border-alert/15 bg-alert/5">
      <div className="container-shell">
        <SectionHeading
          eyebrow="KOTH"
          title="Zona de conflicto activo"
          description="Un bloque militar futurista para eventos de alta tension: entrada clara, riesgo real y recompensa solo para quien aguanta el centro."
        />
        <Card className="relative overflow-hidden border-alert/30 p-6 shadow-alert md:p-8">
          <div className="absolute inset-0 bg-grid-scan bg-[size:38px_38px] opacity-20" />
          <div className="relative grid gap-6 md:grid-cols-4">
            {[
              { label: "Estado", value: admin.koth.status, icon: TriangleAlert },
              { label: "Zona", value: admin.koth.zone, icon: Crosshair },
              { label: "Timer", value: admin.koth.nextWindow, icon: TimerReset },
              { label: "Canal", value: "Alertas Discord", icon: Radio }
            ].map((item) => (
              <div key={item.label} className="rounded-sm border border-alert/25 bg-black/35 p-5">
                <item.icon className="mb-4 h-6 w-6 text-alert" />
                <p className="text-xs uppercase tracking-[0.2em] text-steel">{item.label}</p>
                <p className="mt-2 min-h-12 font-display text-lg font-bold uppercase tracking-[0.08em] text-white">{item.value}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
}
