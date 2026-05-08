"use client";

import { useEffect, useState } from "react";
import { serverConfig } from "@/lib/constants";

export type ServerStatus = {
  online: boolean;
  players: number;
  maxPlayers: number;
  map: string;
  ping: number | null;
  name: string;
  updatedAt: string;
  error?: string;
};

const fallbackStatus: ServerStatus = {
  online: false,
  players: 0,
  maxPlayers: 0,
  map: serverConfig.map,
  ping: null,
  name: serverConfig.name,
  updatedAt: new Date().toISOString()
};

export function useServerStatus() {
  const [status, setStatus] = useState<ServerStatus>(fallbackStatus);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;

    async function load() {
      try {
        const response = await fetch("/api/server-status", { cache: "no-store" });
        const data = (await response.json()) as ServerStatus;
        if (alive) setStatus(data);
      } catch {
        if (alive) {
          setStatus({
            ...fallbackStatus,
            updatedAt: new Date().toISOString(),
            error: "No se pudo consultar el servidor"
          });
        }
      } finally {
        if (alive) setLoading(false);
      }
    }

    load();
    const timer = window.setInterval(load, serverConfig.updateIntervalMs);
    return () => {
      alive = false;
      window.clearInterval(timer);
    };
  }, []);

  return { status, loading };
}
