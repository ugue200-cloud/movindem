import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import "./globals.css";
import { BulleTelephone } from "../components/BulleTelephone";
import { JsonLd } from "@/components/JsonLd";
import { RESEAUX } from "@/lib/reseaux";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const titres = Bricolage_Grotesque({
  variable: "--font-titres",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://movindem.fr"),
  title: {
    default: "MOVINDEM | Déménagement sur-mesure en France & Île-de-France",
    template: "%s | MOVINDEM",
  },
  description:
    "Demandez votre devis de déménagement gratuit avec MOVINDEM : particuliers, transfert administratif et pianos. Estimation rapide en visioconférence.",
  applicationName: "MOVINDEM",
  alternates: {
    canonical: "/",
  },
  // Pas de titre ni d'adresse ici : chaque page met les siens au partage.
  openGraph: {
    siteName: "MOVINDEM",
    type: "website",
    locale: "fr_FR",
    images: [{ url: "/web/partage-movindem.jpg", width: 1200, height: 630, alt: "MOVINDEM, déménagement et transport" }],
  },
};

const movindemGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MovingCompany",
      "@id": "https://movindem.fr/#organization",
      name: "MOVINDEM",
      alternateName: "movindem.fr",
      url: "https://movindem.fr",
      logo: "https://movindem.fr/logo.png",
      email: "contactmovindem.fr@gmail.com",
      description: "MOVINDEM est une entreprise française de déménagement pour particuliers et entreprises.",
      disambiguatingDescription: "Entreprise de déménagement (movindem.fr), sans lien avec les sites ou sociétés au nom proche comme Movidem.",
      areaServed: [
        { "@type": "City", name: "Paris" },
        { "@type": "City", name: "Puteaux" },
        { "@type": "AdministrativeArea", name: "Hauts-de-Seine" },
        { "@type": "AdministrativeArea", name: "Seine-Saint-Denis" },
        { "@type": "AdministrativeArea", name: "Val-de-Marne" },
        { "@type": "AdministrativeArea", name: "Seine-et-Marne" },
        { "@type": "AdministrativeArea", name: "Yvelines" },
        { "@type": "AdministrativeArea", name: "Essonne" },
        { "@type": "AdministrativeArea", name: "Val-d'Oise" },
        { "@type": "AdministrativeArea", name: "Île-de-France" },
        { "@type": "Country", name: "France" },
      ],
      serviceType: [
        "Déménagement particuliers",
        "Déménagement professionnels",
        "Estimation et visite technique",
        "Transport d'objets lourds",
        "Garde-meubles",
      ],
      sameAs: [
        ...RESEAUX.map((r) => r.url),
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://movindem.fr/#website",
      url: "https://movindem.fr",
      name: "MOVINDEM",
      alternateName: "movindem.fr",
      inLanguage: "fr-FR",
      publisher: { "@id": "https://movindem.fr/#organization" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} ${titres.variable} min-h-full flex flex-col antialiased`}
      >
        <JsonLd data={movindemGraph} />
        {children}
        <BulleTelephone />
      </body>
    </html>
  );
}

