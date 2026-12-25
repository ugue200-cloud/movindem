"use client";
import { JsonLd } from "../components/JsonLd";
import { SeoQuickLinks } from "../components/SeoQuickLinks";

import React, { useState } from "react";
import Link from "next/link";

const SERVICES = [
  { label: "Emballage et déballage", icon: "fa-box-open" },
  { label: "Montage et démontage des meubles", icon: "fa-screwdriver-wrench" },
  { label: "Matériel d'emballage", icon: "fa-tape" },
  { label: "Autorisation de stationnement", icon: "fa-square-parking" },
  { label: "Transport d'objets spéciaux (pianos)", icon: "fa-music" },
];

const PILLARS = [
  {
    icon: "fa-video",
    title: "Conseil personnel & calcul de volume en visioconférence",
    text: "Un conseiller dédié évalue votre logement à distance en visio pour un devis précis, sans déplacement inutile.",
  },
  {
    icon: "fa-truck-moving",
    title: "Préparation, chargement, transport, livraison & mise en place",
    text: "Une coordination fluide de bout en bout avec des équipes formées et un suivi clair à chaque étape.",
  },
  {
    icon: "fa-shield-heart",
    title: "Protection des effets & assurance dédiée",
    text: "Couvertures, housses et assurance dédiée pour protéger vos biens du départ jusqu'à l'installation.",
  },
];

const FORMULES = [
  {
    title: "1. LUXE",
    badge: "Tout inclus",
    featured: true,
    image: "/web/luxe.webp",
    alt: "Formule Luxe MOVINDEM",
    items: [
      "Livraison des cartons standards et spéciaux (penderies, verres, tableaux).",
      "Jour 1 : préparation, démontage et protection renforcée des meubles.",
      "Emballage des objets fragiles (notamment cuisine) et penderies pour le linge.",
      "Jour 2 : chargement, transport, livraison et mise en place à la nouvelle adresse.",
      "Remontage des meubles, déballage des fragiles et reprise des cartons.",
    ],
  },
  {
    title: "2. STANDARD",
    badge: null,
    featured: false,
    image: "/web/step-loading.webp",
    alt: "Formule Standard MOVINDEM",
    items: [
      "Livraison des cartons standards selon le volume estimé.",
      "Le client prépare ses cartons (y compris fragiles et effets personnels).",
      "Nos équipes démontent, protègent et chargent les meubles dans le camion.",
      "Transport, livraison et mise en place dans les pièces.",
      "Sans déballage des cartons ni remontage des gros meubles.",
    ],
  },
  {
    title: "3. ÉCONOMIQUE",
    badge: null,
    featured: false,
    image: "/web/hero-bg.webp",
    alt: "Formule Économique MOVINDEM",
    items: [
      "Livraison des cartons à domicile.",
      "Le client remplit ses cartons, démonte et protège lui-même ses meubles.",
      "Portage jusqu'au camion, chargement, transport et déchargement assurés.",
      "Mise en place à la nouvelle adresse.",
      "Notre équipe ne monte pas les meubles et ne déplie/déballe pas les cartons.",
    ],
  },
  {
    title: "4. SERVICES SUPPLÉMENTAIRES",
    badge: "À la demande",
    featured: false,
    image: "/web/step-delivery.webp",
    alt: "Services supplémentaires MOVINDEM",
    items: [
      "Récupération des encombrants à la demande.",
      "Enlèvement des cartons vides après installation.",
      "Évacuation et gestion des déchets en filière adaptée.",
    ],
  },
];

const REVIEWS = [
  {
    name: "Évelyne Martin",
    text: "« Équipe sérieuse, ponctuelle et soigneuse. Devis clair et aucune casse. »",
  },
  {
    name: "Karim Benali",
    text: "« Visio pour le volume très pratique, planning respecté du début à la fin. »",
  },
  {
    name: "Sophie Laurent",
    text: "« Déménagement de piano parfaitement maîtrisé, matériel adapté. »",
  },
  {
    name: "Thomas Lefèvre",
    text: "« Formule Luxe très confortable, tout était prêt pour notre installation. »",
  },
  {
    name: "Nadia Cherif",
    text: "« Transfert de nos bureaux organisé sans coupure d'activité. »",
  },
];

export default function Home() {
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setFailed(false);

    try {
      const formData = new FormData(e.currentTarget);
      const payload = Object.fromEntries(formData.entries());
      payload._subject = "Nouveau devis MOVINDEM";
      payload._template = "table";

      const res = await fetch("https://formsubmit.co/ajax/8d83a6975839e9a010e0f96fa20aa1fd", { keepalive: true,
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await res.json().catch(() => null);
      if (!res.ok || String(result?.success) !== "true") throw new Error("Envoi refusé");

      window.location.assign("/devis-envoye");
    } catch {
      setFailed(true);
      setSending(false);
    }
  };

  return (
    <main className="min-h-screen bg-white text-slate-800">
      {/* EN-TÊTE */}
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{ "@type": "ListItem", "position": 1, "name": "Accueil", "item": "https://movindem.fr/" }] }} />
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/web/logo.webp"
          alt="Logo MOVINDEM"
              className="h-11 w-auto object-contain"
            />
          </Link>

          <nav className="flex flex-wrap items-center gap-5 text-sm font-semibold text-slate-700">
            <a href="#services" className="hover:text-[#0038A8]">
              Déménagement
            </a>
            <a href="#specialites" className="hover:text-[#0038A8]">
              Transfert administratif
            </a>
            <a href="/pianos" className="hover:text-[#0038A8]">
              Pianos
            </a>
            <Link href="/bourse" className="hover:text-[#0038A8]">
              Espace Déménageurs
            </Link>
          </nav>

          <a
            href="tel:+33186760764"
            className="rounded-lg border-2 border-[#E11D2E] px-4 py-2 text-sm font-extrabold text-[#E11D2E] transition hover:bg-[#E11D2E] hover:text-white"
          >
            01 86 76 07 64
          </a>
        </div>
      </header>

      {/* HAUT DE PAGE : FORMULAIRE ì GAUCHE / VISUEL ì DROITE */}
      <section className="bg-slate-50 py-10">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-8 px-4 lg:grid-cols-12">
          <div className="rounded-2xl bg-white p-6 shadow-lg lg:col-span-7">
            <h1 className="text-2xl font-black text-slate-900 sm:text-3xl">
              Votre déménagement <span className="text-[#0038A8]">sur-mesure</span>
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Renseignez votre départ et votre arrivée pour recevoir votre estimation.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  name="nom"
                  required
                  placeholder="Nom *"
                  className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
                />
                <input
                  type="text"
                  name="prenom"
                  required
                  placeholder="Prénom *"
                  className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
                />
                <input
                  type="tel"
                  name="telephone"
                  required
                  placeholder="Téléphone *"
                  className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
                />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="E-mail *"
                  className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm"
                />
              </div>

              <div className="rounded-xl border border-slate-200 p-3.5">
                <p className="mb-2 text-xs font-bold uppercase tracking-wide text-[#0038A8]">
                  Adresse de départ
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <select
                    name="depart_type"
                    required
                    defaultValue=""
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  >
                    <option value="" disabled>
                      Appartement ou maison *
                    </option>
                    <option value="appartement">Appartement</option>
                    <option value="maison">Maison</option>
                  </select>
                  <input
                    type="number"
                    name="depart_etages"
                    min={0}
                    placeholder="Étages (0 = RDC)"
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                  <select
                    name="depart_ascenseur"
                    defaultValue="non"
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  >
                    <option value="non">Ascenseur départ : Non</option>
                    <option value="oui">Ascenseur départ : Oui</option>
                  </select>
                  <input
                    type="number"
                    name="depart_pieces"
                    min={1}
                    placeholder="Nb de pièces / chambres (départ)"
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    name="depart_adresse"
                    required
                    placeholder="N° et nom de rue *"
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm sm:col-span-2"
                  />
                  <input
                    type="text"
                    name="depart_cp"
                    required
                    placeholder="Code postal *"
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    name="depart_ville"
                    required
                    placeholder="Ville *"
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 p-3.5">
                <p className="mb-2 text-xs font-bold uppercase tracking-wide text-[#0038A8]">
                  Adresse d&apos;arrivée
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <select
                    name="arrivee_type"
                    required
                    defaultValue=""
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  >
                    <option value="" disabled>
                      Appartement ou maison *
                    </option>
                    <option value="appartement">Appartement</option>
                    <option value="maison">Maison</option>
                  </select>
                  <input
                    type="number"
                    name="arrivee_etages"
                    min={0}
                    placeholder="Étages (0 = RDC)"
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                  <select
                    name="arrivee_ascenseur"
                    defaultValue="non"
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  >
                    <option value="non">Ascenseur arrivée : Non</option>
                    <option value="oui">Ascenseur arrivée : Oui</option>
                  </select>
                  <input
                    type="number"
                    name="arrivee_pieces"
                    min={1}
                    placeholder="Nb de pièces / chambres (arrivée)"
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    name="arrivee_adresse"
                    required
                    placeholder="N° et nom de rue *"
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm sm:col-span-2"
                  />
                  <input
                    type="text"
                    name="arrivee_cp"
                    required
                    placeholder="Code postal *"
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    name="arrivee_ville"
                    required
                    placeholder="Ville *"
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <label className="block text-xs font-bold uppercase tracking-wide text-[#0038A8]">
                  Estimation du volume (en m³)
                </label>
                <input
                  type="number"
                  name="volume_estime_m3"
                  min={1}
                  placeholder="Ex. : 25 m³ (estimation libre)"
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="w-full rounded-xl bg-[#FF5500] px-5 py-3.5 text-sm font-extrabold uppercase tracking-wide text-white transition hover:bg-[#E11D2E]"
              >
                {sending ? "Envoi en cours..." : "Demander mon devis gratuit"}
              </button>
              {failed && (
                <p role="alert" className="text-sm font-semibold text-red-700">
                  Votre demande n&apos;est pas partie. Réessayez dans un instant ou écrivez à
                  contactmovindem.fr@gmail.com.
                </p>
              )}
            </form>
          </div>

          <div className="relative overflow-hidden rounded-2xl shadow-lg lg:col-span-5">
            <img
              src="/web/luxe.webp"
              fetchPriority="high"
              alt="Équipe MOVINDEM en intervention de déménagement"
              className="h-[620px] w-full object-cover object-top"
            />
            <div className="absolute bottom-4 left-4 rounded-lg bg-[#0038A8]/95 px-4 py-2 text-xs font-bold text-white">
              Accompagnement famille &amp; entreprises
            </div>
          </div>
        </div>
      </section>

      {/* NOS SERVICES EN GRAND */}
      <section id="services" className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-black text-slate-900 sm:text-4xl">
            Nos services de déménagement
          </h2>
          <div className="mx-auto mt-3 h-1 w-20 rounded bg-[#E11D2E]" />

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {SERVICES.map((srv) => (
              <div
                key={srv.label}
                className="flex flex-col items-center rounded-2xl border border-slate-200 bg-slate-50 p-5 text-center"
              >
                <i className={`fa-solid ${srv.icon} mb-3 text-3xl text-[#E11D2E]`} />
                <p className="text-sm font-bold text-slate-800">{srv.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3 ICÔNES PILIERS */}
      <section className="bg-slate-50 py-14">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 md:grid-cols-3">
          {PILLARS.map((p) => (
            <div key={p.title} className="rounded-2xl bg-white p-6 text-center shadow-sm">
              <i className={`fa-solid ${p.icon} mb-3 text-3xl text-[#0038A8]`} />
              <h3 className="text-base font-extrabold text-slate-900">{p.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CATÉGORIES */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-black text-slate-900">
            Les catégories proposées
          </h2>
          <div className="mx-auto mt-3 h-1 w-20 rounded bg-[#0038A8]" />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
            {FORMULES.map((f) => (
              <article
                key={f.title}
                className={`flex flex-col overflow-hidden rounded-2xl border bg-white ${
                  f.featured ? "border-2 border-[#FF5500] shadow-md" : "border-slate-200"
                }`}
              >
                <div className="relative h-44 w-full">
                  <img src={f.image} alt={f.alt} loading="lazy" className="h-full w-full object-cover" />
                  {f.badge && (
                    <span className="absolute right-3 top-3 rounded-full bg-[#FF5500] px-3 py-1 text-xs font-bold text-white">
                      {f.badge}
                    </span>
                  )}
                </div>
                <div className="flex-1 p-5">
                  <h3 className="text-lg font-black text-[#0038A8]">{f.title}</h3>
                  <ul className="mt-3 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-slate-700">
                    {f.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MODÈLES SPÉCIAUX AVEC LOGO MOVINDEM */}
      <section id="specialites" className="bg-slate-50 py-14">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 md:grid-cols-2">
          <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
            <div className="relative h-60">
              <img
                src="/web/transfert-administratif.webp"
                loading="lazy"
                alt="Transfert administratif MOVINDEM"
                className="h-full w-full object-cover object-left"
              />
              </div>
            <div className="p-5">
              <h3 className="text-lg font-black text-slate-900">Transfert administratif</h3>
              <p className="mt-1 text-sm text-slate-600">
                Bureaux, archives et postes informatiques organisés avec planification dédiée.
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
            <div className="relative h-60">
              <img
                src="/web/piano-accueil.webp"
                alt="Déménagement de piano MOVINDEM"
                className="h-full w-full object-cover object-left" loading="lazy" decoding="async" />
              </div>
            <div className="p-5">
              <h3 className="text-lg font-black text-slate-900">Déménagement de piano</h3>
              <p className="mt-1 text-sm text-slate-600">
                Manutention spécialisée pour pianos droits et à queue avec protection intégrale.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ATOUTS & CHIFFRES CLÉS */}
      <section className="py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-xl border-l-4 border-[#FF5500] bg-slate-50 p-4">
              <p className="text-3xl font-black text-[#FF5500]">85 000</p>
              <p className="text-sm font-bold text-slate-800">déménagements réalisés</p>
            </div>
            <div className="rounded-xl border-l-4 border-[#FF5500] bg-slate-50 p-4">
              <p className="text-3xl font-black text-[#FF5500]">4,32 / 5</p>
              <p className="text-sm font-bold text-slate-800">
                note moyenne sur les différentes plateformes
              </p>
            </div>
            <div className="rounded-xl border-l-4 border-[#FF5500] bg-slate-50 p-4">
              <p className="text-3xl font-black text-[#FF5500]">+23 experts</p>
              <p className="text-sm font-bold text-slate-800">
                dédiés au déménagement et aux transferts administratifs
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="text-2xl font-black text-[#0038A8] sm:text-3xl">
              Bien plus qu&apos;une simple entreprise de déménagement
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-700">
              MOVINDEM est à la pointe de la modernité et de la technologie . Estimation à distance
              par visioconférence, optimisation des tournées, suivi clair et outils digitaux
              réduisent les délais et les trajets inutiles tout en gardant la rigueur du terrain.
            </p>
          </div>
        </div>
      </section>

      {/* 5 AVIS CLIENTS */}
      <section className="bg-slate-50 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-2xl font-black text-slate-900">Avis clients</h2>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {REVIEWS.map((r) => (
              <div key={r.name} className="rounded-xl bg-white p-4 shadow-sm">
                <p className="text-sm text-amber-500">★★★★★</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">{r.text}</p>
                <p className="mt-3 text-xs font-bold text-[#0038A8]">{r.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BANDEAU BLEU FRANÇAIS RÉSERVATION & CONTACTS */}
      <section className="bg-[#0038A8] py-14 text-white">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <h2 className="text-3xl font-black">Réservez dès maintenant votre déménagement</h2>
          <p className="mt-2 text-sm text-blue-100">
            Paiement en ligne • Paiement par carte • contactmovindem.fr@gmail.com
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-xl bg-[#002366] p-4">
              <p className="text-xs uppercase tracking-wide text-blue-200">Service commercial</p>
              <p className="mt-1 text-lg font-extrabold">01 86 76 07 64</p>
            </div>
            <div className="rounded-xl bg-[#002366] p-4">
              <p className="text-xs uppercase tracking-wide text-blue-200">
                Chefs des déménageurs &amp; planning
              </p>
              <p className="mt-1 text-lg font-extrabold">01 86 76 07 65</p>
            </div>
            <div className="rounded-xl bg-[#002366] p-4">
              <p className="text-xs uppercase tracking-wide text-blue-200">
                Déclaration de sinistres &amp; assurance
              </p>
              <p className="mt-1 text-lg font-extrabold">01 86 76 07 66</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER PARTENAIRES */}
      <footer className="bg-slate-900 px-6 py-8 text-slate-300">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Partenaires &amp; affiliations
            </p>
            <p className="mt-1 text-sm font-semibold text-white">
              MMA • Generali • M6 • Fédération Française du Déménagement • Crédit Agricole • Visa
            </p>
            <p className="mt-1 text-xs text-slate-400">
              © 2026 MOVINDEM — Tous droits réservés.
            </p>
          </div>

          <div className="flex items-center gap-5">
            <Link href="/demenagement-paris-ile-de-france" className="text-xs font-extrabold hover:text-white">
              Déménagement Paris &amp; Île-de-France
            </Link>
            <Link href="/bourse" className="text-xs font-extrabold hover:text-white">
              Espace Déménageurs
            </Link>
            <a href="tel:+33186760764" className="text-xs font-extrabold text-amber-400">
              01 86 76 07 64
            </a>
          </div>
        </div>
      </footer>
      <SeoQuickLinks />
    </main>
  );
}


