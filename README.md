<p align="center">
  <img src="./public/tdn-logo.png" alt="Tierra de Nadie DayZ" width="180" />
</p>

# Tierra de Nadie ESP PVE/PVP - Temporada IX

Web oficial para el servidor de DayZ **Tierra de Nadie ESP PVE/PVP**, ambientada en la Temporada IX con tematica de invasion, mutaciones, horror biologico, tecnologia abandonada y supervivencia postapocaliptica en Banov.

Incluye pagina principal cinematografica, noticias, tienda, guias, roles, estado del servidor en vivo y contenido editable desde archivos de datos.

## Tecnologias utilizadas

- Next.js 15
- TypeScript
- TailwindCSS
- Framer Motion
- shadcn/ui base
- Node.js API Routes
- GameDig para consulta del servidor DayZ
- Vercel ready

## Comandos

```bash
npm install
npm run dev
npm run build
```

Servidor local:

```bash
http://localhost:3000
```

## Variables de entorno

Copia `.env.example` a `.env.local` y ajusta si hace falta:

```bash
DAYZ_SERVER_HOST=79.137.98.26
DAYZ_QUERY_PORT=27016
UPDATE_INTERVAL_MS=30000
UDP_TIMEOUT_MS=4000
NEXT_PUBLIC_DISCORD_URL=https://discord.gg/FxQR2V92F5
```
