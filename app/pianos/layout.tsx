import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Déménagement de piano : droit et à queue, devis gratuit",
  description:
    "Transport de piano droit ou à queue partout en France : étude des accès, protection et manutention spécialisée. Demandez votre devis gratuit.",
  alternates: { canonical: "/pianos" },
};

export default function PianosLayout({ children }: { children: React.ReactNode }) {
  return children;
}
