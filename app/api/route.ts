import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { ok: false, error: "RESEND_API_KEY manquante sur le serveur" },
        { status: 500 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const typeDemande = body.type || body.formType || "Demande Movindem";

    const lignes = Object.entries(body)
      .filter(([k]) => !["type", "formType", "_subject", "_template", "_captcha"].includes(k))
      .map(([k, v]) => `<li><strong>${k} :</strong> ${String(v ?? "")}</li>`)
      .join("");

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Movindem <onboarding@resend.dev>",
        to: ["velinobab@gmail.com"],
        subject: `[Movindem] ${typeDemande}`,
        html: `<h2>Nouvelle demande (${typeDemande})</h2><ul>${lignes}</ul>`,
      }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return NextResponse.json(
        { ok: false, error: data?.message || "Erreur Resend", data },
        { status: res.status }
      );
    }

    return NextResponse.json({ ok: true, id: data.id || null }, { status: 200 });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Erreur interne du serveur" },
      { status: 500 }
    );
  }
}
