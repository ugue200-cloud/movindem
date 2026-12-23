"use client";

import { useState } from "react";

const PIANO_CATEGORIES = [
  { name: "Piano droit compact", specs: "100–180 kg · H 100–115 · L 140–150 · P 50–60 cm", examples: "Yamaha B1, Kawai K-15" },
  { name: "Piano droit standard", specs: "180–250 kg · H 115–130 · L 145–155 · P 55–65 cm", examples: "Yamaha U1, Kawai K-300" },
  { name: "Piano droit haut de gamme", specs: "230–300 kg · H 125–135 · L 145–160 · P 60–70 cm", examples: "Yamaha U3, Kawai K-500" },
  { name: "Piano à queue quart-de-queue", specs: "180–300 kg · Long. 145–180 · Larg. 145–155 cm", examples: "Yamaha GB1K, Steinway S" },
  { name: "Piano à queue demi-queue", specs: "280–400 kg · Long. 180–220 · Larg. 150–160 cm", examples: "Yamaha C3X, Kawai GX-2" },
  { name: "Piano à queue de concert", specs: "400–600 kg · Long. 220–280 · Larg. 155–165 cm", examples: "Steinway D, Bösendorfer" },
];

const ACCESS_METHODS = [
  "Par escalier",
  "Par ascenseur",
  "Par monte-meuble",
  "Manutention mécanique",
  "Par fenêtre ou balcon",
];

const EQUIPMENT = [
  "Sangles de portage et de levage",
  "Chariots spécialisés piano",
  "Plateaux roulants",
  "Couvertures capitonnées",
  "Housses de protection",
  "Patins et protections de sols",
  "Rampes de franchissement",
  "Monte-meuble",
  "Équipements de levage électriques",
];

const PROCESS_STEPS = [
  { step: "1", title: "Identification du piano", detail: "Type, marque, dimensions" },
  { step: "2", title: "Étude des accès", detail: "Escaliers, ascenseur, monte-meuble" },
  { step: "3", title: "Préparation et protection", detail: "Housses, sangles" },
  { step: "4", title: "Manutention spécialisée", detail: "Équipe dédiée" },
  { step: "5", title: "Transport sécurisé", detail: "Partout en France" },
  { step: "6", title: "Installation à destination", detail: "Mise en place contrôlée" },
];

const COMMITMENTS = [
  "Équipe experte et qualifiée",
  "Matériel professionnel",
  "Protection optimale de votre piano",
  "Transport sécurisé, partout en France",
  "Devis gratuit et sans engagement",
];

export default function PianosPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [form, setForm] = useState({
    pianoType: "Piano droit standard",
    brandModel: "",
    departureAddress: "",
    departureFloor: "",
    arrivalAddress: "",
    arrivalFloor: "",
    preferredMethod: "Par escalier",
    date: "",
    otherItems: "",
    email: "",
    phone: "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://formspree.io/f/mgayppqa", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ _subject: "Nouvelle demande devis Piano - Movindem", ...form }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <main className="mx-auto max-w-6xl space-y-12 px-4 py-12 text-slate-900">
      <div className="mb-6"><a href="/" className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50">← Retour à l'accueil</a></div>
      <section className="grid items-center gap-8 rounded-2xl border border-slate-200 bg-white p-6 md:grid-cols-2">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-600">
            Movindem · Spécialiste pianos
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950">
            Déménagement et transport de pianos
          </h1>
          <p className="text-slate-600">
            Notre expertise à votre service : votre piano entre de bonnes mains, avec un matériel adapté et une prise en charge sur mesure.
          </p>
          <a
            href="#devis-piano"
            className="inline-block rounded-lg bg-slate-950 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Demander votre devis gratuit dès maintenant
          </a>
        </div>
        <img
          src="/images/demenagement-de-piano.jpg"
          alt="Déménagement de piano Movindem"
          className="h-72 w-full rounded-xl object-cover"
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold">1. Les différentes catégories de pianos</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {PIANO_CATEGORIES.map((item) => (
            <div key={item.name} className="rounded-xl border border-slate-200 bg-white p-4">
              <h3 className="font-semibold text-slate-950">{item.name}</h3>
              <p className="mt-1 text-sm text-slate-700">{item.specs}</p>
              <p className="mt-2 text-xs text-slate-500">Ex. : {item.examples}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-bold">2. Les différentes méthodes de déménagement</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
            {ACCESS_METHODS.map((m) => <li key={m}>{m}</li>)}
          </ul>
          <p className="mt-4 text-xs text-slate-600">
            Une équipe spécialisée, un matériel adapté à chaque configuration et des solutions sur mesure en toute sécurité.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-bold">3. Un matériel professionnel complet</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
            {EQUIPMENT.map((eq) => <li key={eq}>{eq}</li>)}
          </ul>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold">4. Notre processus d&apos;intervention</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {PROCESS_STEPS.map((s) => (
            <div key={s.step} className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="text-sm font-bold text-amber-600">Étape {s.step}</div>
              <div className="mt-1 font-semibold text-slate-950">{s.title}</div>
              <div className="mt-1 text-xs text-slate-600">{s.detail}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-bold">5. Informations indispensables pour votre devis</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
            <li><strong>Sur le piano :</strong> type (droit, à queue...), format, marque et modèle, nombre.</li>
            <li><strong>Lieu de départ :</strong> adresse, étage, ascenseur ou non, escaliers et accès.</li>
            <li><strong>Lieu d&apos;arrivée :</strong> adresse, étage, ascenseur ou non, accès.</li>
            <li><strong>Moyen souhaité :</strong> escalier, ascenseur, monte-meuble.</li>
            <li><strong>Compléments :</strong> date, autres meubles, photos.</li>
          </ul>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-bold">6. Nos engagements</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
            {COMMITMENTS.map((c) => <li key={c}>{c}</li>)}
          </ul>
          <p className="mt-4 rounded-lg bg-slate-100 p-3 text-xs text-slate-700">
            <strong>À savoir :</strong> un piano peut nécessiter un accordage après un déménagement en raison des variations de température et d&apos;humidité.
          </p>
        </div>
      </section>

      <section id="devis-piano" className="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="text-2xl font-bold">Formulaire intelligent — Devis piano</h2>
        <form onSubmit={handleSubmit} className="mt-4 grid gap-4 md:grid-cols-2">
          <select className="rounded-lg border p-3" value={form.pianoType} onChange={(e) => setForm({ ...form, pianoType: e.target.value })}>
            {PIANO_CATEGORIES.map((c) => <option key={c.name} value={c.name}>{c.name}</option>)}
          </select>
          <input className="rounded-lg border p-3" placeholder="Marque et modèle (ex. Yamaha U1)" value={form.brandModel} onChange={(e) => setForm({ ...form, brandModel: e.target.value })} required />
          <input className="rounded-lg border p-3" placeholder="Adresse de départ" value={form.departureAddress} onChange={(e) => setForm({ ...form, departureAddress: e.target.value })} required />
          <input className="rounded-lg border p-3" placeholder="Étage / ascenseur départ" value={form.departureFloor} onChange={(e) => setForm({ ...form, departureFloor: e.target.value })} />
          <input className="rounded-lg border p-3" placeholder="Adresse d'arrivée" value={form.arrivalAddress} onChange={(e) => setForm({ ...form, arrivalAddress: e.target.value })} required />
          <input className="rounded-lg border p-3" placeholder="Étage / ascenseur arrivée" value={form.arrivalFloor} onChange={(e) => setForm({ ...form, arrivalFloor: e.target.value })} />
          <select className="rounded-lg border p-3" value={form.preferredMethod} onChange={(e) => setForm({ ...form, preferredMethod: e.target.value })}>
            {ACCESS_METHODS.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
          <input type="date" className="rounded-lg border p-3" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          <input type="email" className="rounded-lg border p-3" placeholder="Votre e-mail" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <input type="tel" className="rounded-lg border p-3" placeholder="Votre téléphone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
          <textarea className="rounded-lg border p-3 md:col-span-2" rows={3} placeholder="Autres meubles, contraintes d'accès, lien photos..." value={form.otherItems} onChange={(e) => setForm({ ...form, otherItems: e.target.value })} />
          <button type="submit" disabled={status === "sending"} className="rounded-lg bg-slate-950 px-5 py-3 font-semibold text-white md:col-span-2">
            {status === "sending" ? "Envoi..." : "Envoyer ma demande de devis piano"}
          </button>
        </form>
        {status === "sent" && <p className="mt-3 text-sm font-medium text-emerald-700">Demande envoyée avec succès.</p>}
        {status === "error" && <p className="mt-3 text-sm font-medium text-red-600">Erreur lors de l&apos;envoi, réessayez.</p>}
      </section>
    </main>
  );
}
