import type { Metadata } from "next";
import { Bloc, Cartes, Liens, PageContenu } from "../../../components/PageContenu";

export const metadata: Metadata = {
  title: "Monte-meubles pour déménagement jusqu'au 9e étage",
  description: "Escalier étroit, meuble trop grand, étage élevé : le monte-meubles MOVINDEM passe par la fenêtre ou le balcon, jusqu'au 9e étage. Devis gratuit.",
  alternates: { canonical: "/services/monte-meubles" },
};

const FAQ = [
  { q: "Jusqu'à quel étage peut-il monter ?", r: "Jusqu'au 9e étage, si la rue et la façade permettent de placer le camion au bon endroit." },
  { q: "Quel poids peut-il porter ?", r: "Le poids possible change avec l'étage. Donnez-nous la liste de vos meubles lourds : nous vérifions avant le jour J." },
  { q: "Peut-on monter dans le monte-meubles ?", r: "Non. Il transporte uniquement des meubles et des cartons, jamais des personnes." },
  { q: "Que se passe-t-il s'il y a trop de vent ?", r: "Le monte-meubles reste à l'arrêt par vent fort, pour la sécurité de tous. Nous décidons alors avec vous de la suite." },
];

export default function MonteMeublesPage() {
  return (
    <PageContenu surtitre="Prestations" titre="Monte-meubles pour votre déménagement" service="Déménagement avec monte-meubles" zone="France"
      intro={["Un canapé qui ne passe pas dans l'escalier, une armoire trop haute pour l'ascenseur, un sixième étage sans ascenseur : le monte-meubles sort vos affaires par la fenêtre ou le balcon.", "MOVINDEM dispose de son propre monte-meubles, monté sur camion. Il atteint le 9e étage, selon l'accès et la place devant l'immeuble."]}
      fil={[{ nom: "Monte-meubles", href: "/services/monte-meubles" }]}>
      <Bloc titre="Notre monte-meubles">
        <img src="/web/monte-meubles.webp" width={1152} height={863} alt="Le camion monte-meubles MOVINDEM, échelle repliée au-dessus de la cabine" className="h-auto w-full rounded-3xl" />
      </Bloc>
      <Bloc titre="Quand est-il utile ?" gris>
        <Cartes items={[
          { titre: "L'escalier est étroit ou tournant", texte: "Les grands meubles passent par l'extérieur, sans frotter les murs ni forcer dans les virages." },
          { titre: "L'ascenseur est petit ou interdit", texte: "Certains immeubles réservent l'ascenseur aux personnes. Le monte-meubles évite aussi de le bloquer toute la journée." },
          { titre: "L'étage est élevé", texte: "Les cartons descendent par plateaux entiers, au lieu d'être portés un par un sur plusieurs étages." },
          { titre: "Un meuble est lourd ou encombrant", texte: "Canapé d'angle, grande armoire, réfrigérateur américain : on évite de le démonter quand la fenêtre est assez large." },
        ]} />
      </Bloc>
      <Bloc titre="Ce que nous vérifions avec vous">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>La fenêtre ou le balcon :</strong> sa largeur, sa hauteur et la façon dont elle s&apos;ouvre.</li>
          <li><strong>La façade :</strong> stores, câbles, arbres ou marquise peuvent gêner l&apos;échelle.</li>
          <li><strong>La rue :</strong> il faut un sol stable et assez de place pour le camion.</li>
          <li><strong>Les meubles :</strong> leur poids et leurs dimensions, surtout pour les étages élevés.</li>
        </ul>
        <p className="mt-4">Une visite en visioconférence suffit souvent pour répondre à ces questions. Quelques photos de la façade et de la rue aident aussi.</p>
      </Bloc>
      <Bloc titre="Autorisation : pensez-y tôt" gris>
        <p>Un monte-meubles occupe la chaussée ou le trottoir. Il faut donc en général une autorisation de la mairie, et le délai change d&apos;une ville à l&apos;autre. Nos <a href="/demenagement" className="font-semibold text-[#0038A8] underline">pages par ville</a> indiquent les règles relevées auprès des mairies.</p>
      </Bloc>
      <Bloc titre="Questions fréquentes sur le monte-meubles">
        <div className="space-y-6">{FAQ.map((f) => <div key={f.q}><h3 className="font-extrabold text-slate-900">{f.q}</h3><p className="mt-1">{f.r}</p></div>)}</div>
      </Bloc>
      <Bloc titre="Voir aussi" gris><Liens items={[{ href: "/pianos", label: "Transport de piano" }, { href: "/services/emballage", label: "Emballage et formules" }, { href: "/calculateur-volume", label: "Calculer mon volume" }]} /></Bloc>
    </PageContenu>
  );
}
