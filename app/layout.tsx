import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MovingCompany",
    name: "MOVINDEM",
    url: "https://movindem.fr",
    logo: "https://movindem.fr/logo.png", // Remplace par le vrai nom de ton fichier logo dans /public si besoin
    email: "contactmovindem.fr@gmail.com",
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
  };

  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-full flex flex-col antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}