import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

import { Ambiente } from "@/components/layout/Ambiente";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { ScrollSuave } from "@/components/layout/ScrollSuave";
import { site } from "@/lib/site";
import { recursos } from "@/lib/recursos";

const display = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const cuerpo = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "ORVANTA · Investigamos antes de proponer",
    template: "%s · ORVANTA",
  },
  description: site.descripcion,
  keywords: [
    "investigación de mercado",
    "estrategia de marketing",
    "contenido con IA",
    "imágenes para anuncios",
    "videos para anuncios",
    "anuncios",
    "ecommerce",
    "agencia",
  ],
  applicationName: site.nombre,
  authors: [{ name: site.nombre }],
  creator: site.nombre,
  publisher: site.nombre,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: site.url,
    siteName: site.nombre,
    title: "ORVANTA · Investigamos antes de proponer",
    description: site.descripcion,
    // PENDIENTE: añade /public/og.jpg (1200x630) y descomenta la línea de abajo.
    // images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "ORVANTA" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ORVANTA · Investigamos antes de proponer",
    description: site.descripcion,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#04050a",
  colorScheme: "dark",
};

const datosEstructurados = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.nombre,
  slogan: site.lema,
  description: site.descripcion,
  url: site.url,
  areaServed: "Global",
  availableLanguage: "es",
  knowsAbout: [
    "Investigación de mercado",
    "Análisis de competencia",
    "Estrategia de contenido",
    "Embudos de venta",
    "Contenido generado con inteligencia artificial",
    "Publicidad digital",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${display.variable} ${cuerpo.variable} ${mono.variable}`}>
      <head>
        {/* Sin JavaScript, todo el contenido se muestra ya. Un noscript no toca
            el className de <html>, así que no desajusta la hidratación. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important}
.banda{opacity:1 !important}
.banda:not(:first-child){display:none}
.texto-partido .w,.texto-partido .c,.banda .sub,.banda .cta{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(datosEstructurados) }}
        />
      </head>
      <body className="min-h-svh antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-electric focus:px-5 focus:py-3 focus:text-sm focus:text-white"
        >
          Saltar al contenido
        </a>

        <Ambiente />
        <ScrollSuave />
        <Nav logoDisponible={recursos.logotipo} />

        <main id="main" tabIndex={-1}>
          {children}
        </main>

        <Footer logoDisponible={recursos.logotipo} />
      </body>
    </html>
  );
}
