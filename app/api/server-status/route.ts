import { NextResponse } from "next/server";
import { serverConfig } from "@/lib/constants";

export const dynamic = "force-dynamic";

type GameDigResult = {
  name?: string;
  map?: string;
  ping?: number;
  players?: unknown[];
  maxplayers?: number;
};

export async function GET() {
  try {
    const { GameDig } = await import("gamedig");
    const started = Date.now();
    const result = (await GameDig.query({
      type: "dayz",
      host: serverConfig.host,
      port: serverConfig.queryPort,
      socketTimeout: serverConfig.udpTimeoutMs,
      attemptTimeout: serverConfig.udpTimeoutMs,
      maxAttempts: 1
    })) as GameDigResult;

    return NextResponse.json({
      online: true,
      players: result.players?.length ?? 0,
      maxPlayers: result.maxplayers ?? 0,
      map: result.map || serverConfig.map,
      ping: result.ping ?? Date.now() - started,
      name: result.name || serverConfig.name,
      updatedAt: new Date().toISOString()
    });
  } catch (error) {
    return NextResponse.json(
      {
        online: false,
        players: 0,
        maxPlayers: 0,
        map: serverConfig.map,
        ping: null,
        name: serverConfig.name,
        updatedAt: new Date().toISOString(),
        error: error instanceof Error ? error.message : "Servidor sin respuesta"
      },
      { status: 200 }
    );
  }
}
