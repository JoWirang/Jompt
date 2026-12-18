import { NextResponse } from "next/server";
import { creditPayment, markPayment } from "@/lib/payments";
import { verifyXenditCallback } from "@/lib/payments/xendit";

// Xendit invoice callback. Set this URL in the Xendit dashboard:
//   https://<your-domain>/api/payments/xendit
export async function POST(req: Request) {
  if (!verifyXenditCallback(req.headers.get("x-callback-token"))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = (await req.json().catch(() => ({}))) as { external_id?: string; status?: string };
  const ref = body.external_id;
  if (!ref) return NextResponse.json({ ok: true });
  if (body.status === "PAID" || body.status === "SETTLED") await creditPayment("xendit", ref);
  else if (body.status === "EXPIRED") await markPayment("xendit", ref, "expired");
  return NextResponse.json({ ok: true });
}
