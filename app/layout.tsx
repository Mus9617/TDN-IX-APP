import type { Metadata } from "next";
import { Orbitron, Rajdhani } from "next/font/google";
import "./globals.css";
import { AmbientBackground } from "@/components/ambient-background";
import { CinematicLoader } from "@/components/cinematic-loader";
import { Footer } from "@/components/footer";
import { HoverSound } from "@/components/hover-sound";
import { Navbar } from "@/components/navbar";
import { serverConfig } from "@/lib/constants";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap"
});

const rajdhani = Rajdhani({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap"
});

export const metadata: Metadata = {
  title: "Tierra de Nadie ESP PVE/PVP | Temporada IX",
  description: "Web oficial del servidor DayZ Tierra de Nadie ESP PVE/PVP. Temporada IX: invasion, mutaciones y supervivencia en Banov.",
  metadataBase: new URL("https://tdn-ix.vercel.app"),
  openGraph: {
    title: "Tierra de Nadie - Temporada IX",
    description: "Sobrevive entre mutaciones, facciones y horrores desconocidos en Banov.",
    images: ["/tdn-logo.png"],
    type: "website"
  },
  keywords: ["DayZ", "Tierra de Nadie", "Banov", "PVE", "PVP", "Servidor ESP", "Temporada IX"]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${orbitron.variable} ${rajdhani.variable}`}>
      <body suppressHydrationWarning>
        <AmbientBackground />
        <CinematicLoader />
        <HoverSound />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: serverConfig.name,
              description: "Servidor DayZ ESP PVE/PVP en Banov",
              url: "https://tdn-ix.vercel.app"
            })
          }}
        />
      </body>
    </html>
  );
}
