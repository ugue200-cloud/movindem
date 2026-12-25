import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Déménageurs : devenir partenaire",
  description:
    "Vous êtes déménageur ? Présentez votre entreprise à MOVINDEM pour accéder à des déménagements partout en France.",
  alternates: { canonical: "/bourse" },
};

export default function BourseLayout({ children }: { children: React.ReactNode }) {
  return children;
}
