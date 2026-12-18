import { NextResponse } from "next/server";
import { creditPayment, expectedAmount, markPayment } from "@/lib/payments";
import { midtransOutcome, verifyMidtransNotification, type MidtransNotification } from "@/lib/payments/midtrans";

// Midtrans payment notification. Set this URL in the Midtrans dashboard
// (Settings > Payment > Notification URL): https://<domain>/api/payments/midtrans
export async function POST(req: Request) {
  const n = (await req.json().catch(() => ({}))) as MidtransNotification;
  // Midtrans's "Test notification URL" button sends a made-up payload and treats
  // any non-2xx as a failure. A payload that does not verify is ignored (nothing
  // is credited) but still answered with 200.
  if (!(await verifyMidtransNotification(n))) return NextResponse.json({ ok: true, ignored: true });
  const ref = n.order_id!;
  const outcome = midtransOutcome(n);
  if (outcome === "paid") {
    const expected = await expectedAmount("midtrans", ref);
    if (expected === null || Number(n.gross_amount) !== expected) {
      console.error("Midtrans amount mismatch", ref, n.gross_amount, expected);
      return NextResponse.json({ ok: true });
    }
    await creditPayment("midtrans", ref);
  } else if (outcome === "failed" || outcome === "expired") {
    await markPayment("midtrans", ref, outcome);
  }
  return NextResponse.json({ ok: true });
}
