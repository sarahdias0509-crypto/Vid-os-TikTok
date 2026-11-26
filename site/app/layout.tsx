import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { business } from "@/lib/config.ts";
import { demoMode } from "@/lib/payments.ts";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `${business.name} — Extensions & lissages à domicile à Genève`,
    description: "Extensions de cheveux Weft et Tape-ins, lissages et soins botox capillaires à domicile à Genève. Réservation en ligne.",
    // Tant que les paiements sont simulés, le site n'est pas indexé par Google.
    robots: demoMode() ? { index: false, follow: false } : undefined,
  };
}

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#faf6f1" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr-CH">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Inter:wght@400;600;700&display=swap"
        />
      </head>
      <body>
        {demoMode() && (
          <div className="demo-banner" role="status">Site en test : les paiements sont simulés et aucune réservation n&apos;est réelle.</div>
        )}
        <header className="header">
          <div className="container">
            <Link href="/" className="logo">{business.name}</Link>
            <nav className="nav" aria-label="Navigation principale">
              <Link href="/#prestations" className="hide-sm">Prestations</Link>
              <Link href="/boutique">Boutique</Link>
              <Link href="/reserver" className="cta">Réserver</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="footer">
          <div className="container">
            <span>© {new Date().getFullYear()} {business.name} · À domicile · {business.area}</span>
            <a href={`https://instagram.com/${business.instagram}`} target="_blank" rel="noopener noreferrer">
              Instagram @{business.instagram}
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
