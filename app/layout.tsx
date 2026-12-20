import type { Metadata, Viewport } from "next";
import { Archivo, Martian_Mono, Saira_Stencil } from "next/font/google";
import ChatLayout from "@/components/chat/ChatLayout";
import Halloween from "@/components/Halloween";
import CookieBanner from "@/components/CookieBanner";
import SiteAnalytics from "@/components/SiteAnalytics";
import { LangProvider } from "@/lib/i18n";
import "./globals.css";

const stencil = Saira_Stencil({
  variable: "--font-saira-stencil",
  subsets: ["latin"],
  axes: ["wdth"],
  adjustFontFallback: false,
});

const mono = Martian_Mono({
  variable: "--font-martian-mono",
  subsets: ["latin"],
  axes: ["wdth"],
});

const sans = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

// The site's public address: used to resolve Open Graph / link-preview images.
const siteUrl = "https://forestmediarecords.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Forest Media Récords — Forjamos artistas en Medellín",
  description:
    "Forest Media Récords es una compañía musical de Medellín dedicada a desarrollar artistas. Envía tu música, reserva el estudio y conoce a nuestros artistas.",
  openGraph: {
    title: "Forest Media Récords",
    description: "Forjamos artistas en Medellín. Envía tu música o reserva el estudio.",
    images: ["/brand/logo.png"],
    locale: "es_CO",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0d",
  colorScheme: "dark",
  // the phone's action bar reaches the screen edge and pads itself with env(safe-area-inset-bottom)
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${stencil.variable} ${mono.variable} ${sans.variable} antialiased`}>
      <body>
        <LangProvider>
          {children}
          <ChatLayout />
          <CookieBanner />
          <Halloween />
          <SiteAnalytics />
        </LangProvider>
      </body>
    </html>
  );
}
