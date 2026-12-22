import { NextResponse } from "next/server";
import { buyOpen, prdEnabled, specLive } from "@/lib/prd/config";
import { availableCurrencies, startCheckout, tooManyPendingCheckouts, type Currency } from "@/lib/payments";
import { currentUser } from "@/lib/session";
import { isCrossSite, NO_STORE } from "@/lib/security";
import { clientIp, overLimit, tooManyRequests } from "@/lib/rate-limit";

export async function POST(req: Request) {
  if (!prdEnabled()) return NextResponse.json({ error: "Not found" }, { status: 404 });
  // Coming soon: no new payments are started. The payment webhook is not touched (it must keep working).
  if (!specLive()) return NextResponse.json({ error: "Buying tokens is not open yet." }, { status: 403, headers: NO_STORE });
  // Spec is free for now: token packs are not on sale until NEXT_PUBLIC_SPEC_BUY=1 (lib/prd/config.ts buyOpen).
  if (!buyOpen()) return NextResponse.json({ error: "Spec is free for now, so tokens are not for sale." }, { status: 403, headers: NO_STORE });
  if (isCrossSite(req)) return NextResponse.json({ error: "Forbidden" }, { status: 403, headers: NO_STORE });
  const ip = clientIp(req);
  if (ip && (await overLimit("RL_IP", `checkout:${ip}`))) return tooManyRequests();
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "Please sign in first." }, { status: 401, headers: NO_STORE });
  if (await overLimit("RL_PAY", user.id)) return tooManyRequests();
  const body = (await req.json().catch(() => ({}))) as { currency?: string };
  const currency = (body.currency === "USD" ? "USD" : "IDR") as Currency;
  if (!availableCurrencies().includes(currency)) {
    return NextResponse.json({ error: "Buying tokens is not open yet." }, { status: 400, headers: NO_STORE });
  }
  // A signed-in user cannot pile up unpaid orders (each one calls the payment gateway).
  if (await tooManyPendingCheckouts(user.id)) {
    return NextResponse.json({ error: "Too many open payments. Please finish or wait a few minutes, then try again." }, { status: 429, headers: NO_STORE });
  }
  try {
    const url = await startCheckout({ userId: user.id, email: user.email, name: user.name, currency, origin: new URL(req.url).origin });
    return NextResponse.json({ url }, { headers: NO_STORE });
  } catch (err) {
    console.error("Checkout failed", err);
    return NextResponse.json({ error: "Could not start the payment. Please try again." }, { status: 500, headers: NO_STORE });
  }
}
