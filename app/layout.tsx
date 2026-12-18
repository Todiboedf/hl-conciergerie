import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Toaster } from "@/components/ui/sonner";
import { ClarityAnalytics } from "@/components/ClarityAnalytics";
import { SITE, SITE_URL } from "@/lib/site";

// Polices variables hébergées dans le dépôt (licence OFL, voir
// app/fonts/OFL-*.txt) : aucun appel réseau au build ni au chargement.
const montserrat = localFont({
  src: "./fonts/montserrat-latin-variable.woff2",
  variable: "--font-montserrat",
  weight: "100 900",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter-latin-variable.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const DESCRIPTION =
  "Conciergerie niçoise pour la location courte durée\u00A0: annonces, voyageurs, ménage, tarifs. Vous recevez vos revenus et un relevé clair chaque mois.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE.name} · Conciergerie et gestion locative à Nice`,
    template: `%s · ${SITE.name}`,
  },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  keywords: [
    "conciergerie Nice",
    "gestion locative Nice",
    "location courte durée Nice",
    "conciergerie Airbnb Nice",
    "Cap Rivage",
  ],
  authors: [{ name: SITE.name }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: SITE.name,
    title: `${SITE.name} · Conciergerie et gestion locative à Nice`,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#00359b",
};

const POSTAL_ADDRESS = {
  "@type": "PostalAddress",
  addressLocality: "Nice",
  addressRegion: "Provence-Alpes-Côte d'Azur",
  postalCode: "06000",
  addressCountry: "FR",
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE.name,
  url: SITE_URL,
  logo: `${SITE_URL}/icon.svg`,
  image: `${SITE_URL}/opengraph-image`,
  description: DESCRIPTION,
  email: SITE.email,
  address: POSTAL_ADDRESS,
  areaServed: [{ "@type": "City", name: "Nice" }],
  serviceType: "Gestion de locations courte durée",
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE.name,
  url: SITE_URL,
  inLanguage: "fr-FR",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${montserrat.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        {/* Réduit le coût du premier appel à l'outil de mesure d'audience. */}
        <link rel="dns-prefetch" href="https://www.clarity.ms" />
      </head>
      <body className="flex min-h-full flex-col bg-creme text-marine">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-display focus:text-sm focus:text-royal"
        >
          Aller au contenu
        </a>
        <Header />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <Footer />
        <Toaster position="top-right" richColors closeButton />
        <ClarityAnalytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd),
          }}
        />
      </body>
    </html>
  );
}
