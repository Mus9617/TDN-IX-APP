"use client";

import { Activity, RadioTower, Satellite, ShieldAlert, Users } from "lucide-react";
import { motion } from "framer-motion";
import { useServerStatus } from "@/hooks/use-server-status";
import { Card } from "@/components/ui/card";

function AnimatedNumber({ value }: { value: number }) {
  return (
    <motion.span
      key={value}
      initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.35 }}
    >
      {value}
    </motion.span>
  );
}

export function ServerStatusPanel({ compact = false }: { compact?: boolean }) {
  const { status, loading } = useServerStatus();
  const updated = new Intl.DateTimeFormat("es-ES", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  }).format(new Date(status.updatedAt));

  const items = [
    { label: "Jugadores", value: "players", icon: Users },
    { label: "Ping", value: status.ping ? `${status.ping} ms` : "--", icon: Activity },
    { label: "Mapa", value: status.map || "BANOV", icon: Satellite },
    { label: "Estado", value: status.online ? "Online" : "Offline", icon: RadioTower }
  ];

  return (
    <Card className={compact ? "p-4" : "p-5 md:p-6"}>
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="font-display text-xs uppercase tracking-[0.28em] text-toxic">Live server status</p>
          <h3 className="mt-1 text-xl font-semibold text-white">Panel militar de Banov</h3>
        </div>
        <div className="flex items-center gap-2 rounded-sm border border-white/10 bg-black/35 px-3 py-2">
          <span className={`h-2.5 w-2.5 rounded-full ${status.online ? "bg-toxic shadow-toxic" : "bg-alert shadow-alert"}`} />
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-steel">
            {loading ? "Sincronizando" : status.online ? "Activo" : "Caido"}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {items.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06 }}
            className="rounded-sm border border-white/10 bg-black/25 p-4"
          >
            <item.icon className="mb-3 h-5 w-5 text-reactor" />
            <p className="text-xs uppercase tracking-[0.2em] text-steel">{item.label}</p>
            <p className="mt-1 font-display text-lg font-bold text-white">
              {item.value === "players" ? (
                <>
                  <AnimatedNumber value={status.players} />/{status.maxPlayers || "--"}
                </>
              ) : (
                item.value
              )}
            </p>
          </motion.div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs uppercase tracking-[0.16em] text-steel">
        <span>Actualizacion cada 30 segundos</span>
        <span>Ultima lectura: {updated}</span>
      </div>
      {status.error ? (
        <div className="mt-4 flex items-center gap-2 text-sm text-alert">
          <ShieldAlert className="h-4 w-4" />
          {status.error}
        </div>
      ) : null}
    </Card>
  );
}
