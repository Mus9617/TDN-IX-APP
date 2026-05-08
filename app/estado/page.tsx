import { ServerStatusPanel } from "@/components/server-status-panel";
import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";
import { serverConfig } from "@/lib/constants";

export default function EstadoPage() {
  return (
    <section className="section-pad pt-36">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Estado"
          title="Monitor live DayZ"
          description="Consulta backend al servidor mediante query UDP. La interfaz se actualiza automaticamente cada 30 segundos."
        />
        <div className="grid gap-6 lg:grid-cols-[1.15fr_.85fr]">
          <ServerStatusPanel />
          <Card className="p-6">
            <h2 className="font-display text-2xl font-bold uppercase tracking-[0.12em] text-white">Configuracion</h2>
            <dl className="mt-6 grid gap-4 text-sm">
              {[
                ["Host", serverConfig.host],
                ["Query port", String(serverConfig.queryPort)],
                ["Timeout UDP", `${serverConfig.udpTimeoutMs} ms`],
                ["Intervalo", `${serverConfig.updateIntervalMs} ms`],
                ["Mapa", serverConfig.map]
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between border-b border-white/10 pb-3">
                  <dt className="uppercase tracking-[0.18em] text-steel">{label}</dt>
                  <dd className="font-display font-bold text-toxic">{value}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </div>
      </div>
    </section>
  );
}
