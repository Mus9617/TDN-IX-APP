export const serverConfig = {
  name: "Tierra de Nadie ESP PVE/PVP",
  season: "Temporada IX",
  invasion: "Invasion",
  map: "BANOV",
  host: process.env.DAYZ_SERVER_HOST ?? "79.137.98.26",
  queryPort: Number(process.env.DAYZ_QUERY_PORT ?? 27016),
  updateIntervalMs: Number(process.env.UPDATE_INTERVAL_MS ?? 30000),
  udpTimeoutMs: Number(process.env.UDP_TIMEOUT_MS ?? 4000),
  discordUrl: process.env.NEXT_PUBLIC_DISCORD_URL ?? "https://discord.gg/FxQR2V92F5",
  paypalUrl: "https://paypal.me/tierradenadiedayz",
  connectUrl: "steam://connect/79.137.98.26:2802"
};
