import Link from "next/link";

export default function DevisEnvoyePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12 text-slate-800">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-lg">
        <img
          src="/web/logo.webp"
          alt="Logo MOVINDEM"
          className="mx-auto h-14 w-auto object-contain"
        />

        <div className="mx-auto mt-6 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-4xl text-emerald-600">
          <span role="img" aria-label="Sourire">&#128522;</span>
        </div>

        <h1 className="mt-5 text-2xl font-black text-slate-900 sm:text-3xl">
          Bravo, votre demande de devis a &#233;t&#233; envoy&#233;e.
        </h1>

        <p className="mt-3 text-base leading-relaxed text-slate-600">
          Un membre de l&apos;&#233;quipe de Movindem vous contactera tr&#232;s prochainement.
        </p>

        <p className="mt-4 rounded-xl border border-[#FF5500]/40 bg-[#FF5500]/10 px-4 py-3 text-sm font-extrabold text-[#FF6A00]">
          Un appel visioconf&#233;rence sera r&#233;alis&#233; avec un expert de d&#233;m&#233;nagement pour le calcul du volume &#224; distance.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="rounded-xl bg-[#0038A8] px-6 py-3 text-sm font-extrabold text-white transition hover:bg-[#002366]"
          >
            Retour &#224; l&apos;accueil
          </Link>
          <a
            href="tel:+33186760764"
            className="rounded-xl border-2 border-[#E11D2E] px-6 py-3 text-sm font-extrabold text-[#E11D2E] transition hover:bg-[#E11D2E] hover:text-white"
          >
            01 86 76 07 64
          </a>
        </div>
      </div>
    </main>
  );
}