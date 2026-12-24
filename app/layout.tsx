import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { JsonLd } from "@/components/JsonLd";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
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
  alternates: {
    canonical: "/",
  },
};

const movindemGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "MovingCompany",
      "@id": "https://movindem.fr/#organization",
      name: "MOVINDEM",
      url: "https://movindem.fr",
      logo: "https://movindem.fr/logo.png",
      email: "contactmovindem.fr@gmail.com",
      telephone: "+33186760764",
      address: {
        "@type": "PostalAddress",
        streetAddress: "1 Parvis de la Défense",
        postalCode: "92800",
        addressLocality: "Puteaux",
        addressCountry: "FR",
      },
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
        "https://www.tiktok.com/@movindemessagerie",
        "https://www.facebook.com/share/1aqQ9JLKjB/"
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://movindem.fr/#website",
      url: "https://movindem.fr",
      name: "MOVINDEM",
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
        className={`${geistSans.variable} ${geistMono.variable} min-h-full flex flex-col antialiased`}
      >
        <JsonLd data={movindemGraph} />
        {children}
      </body>
    </html>
  );
}

