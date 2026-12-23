import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ ok: false, error: "RESEND_API_KEY manquante" }, { status: 500 });
    }
    const body = await req.json().catch(() => ({}));
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Movindem <onboarding@resend.dev>",
        to: ["velinobab@gmail.com"],
        subject: `[Movindem] ${body.typeDemande || "Demande"}`,
        html: `<pre>${JSON.stringify(body, null, 2)}</pre>`,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return NextResponse.json({ ok: false, resendStatus: res.status, error: data }, { status: res.status });
    }
    return NextResponse.json({ ok: true, id: data.id || null }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
  }
}
