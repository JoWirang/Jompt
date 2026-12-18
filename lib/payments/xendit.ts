import "server-only";

// Xendit hosted invoice: QRIS, e-wallets, bank transfer and cards.
//   XENDIT_SECRET_KEY      secret API key (server only)
//   XENDIT_WEBHOOK_TOKEN   callback verification token from the Xendit dashboard
//   XENDIT_USD=1           also offer USD (only if USD is enabled on the account)
//   XENDIT_METHODS=...     comma list of allowed methods; default keeps only
//                          the low-fee ones (flat-fee bank transfers would take
//                          about half of a Rp 10.000 sale)

const DEFAULT_METHODS = ["QRIS", "DANA", "LINKAJA", "OVO", "SHOPEEPAY", "CREDIT_CARD"];
function methods(): string[] {
  const v = process.env.XENDIT_METHODS;
  return v ? v.split(",").map((m) => m.trim().toUpperCase()).filter(Boolean) : DEFAULT_METHODS;
}

export function xenditReady(): boolean {
  return Boolean(process.env.XENDIT_SECRET_KEY && process.env.XENDIT_WEBHOOK_TOKEN);
}

export function xenditUsdEnabled(): boolean {
  return process.env.XENDIT_USD === "1";
}

export async function createXenditInvoice(o: {
  ref: string;
  amount: number;
  currency: "IDR" | "USD";
  email: string | null;
  description: string;
  successUrl: string;
  failureUrl: string;
}): Promise<string> {
  const auth = btoa(`${process.env.XENDIT_SECRET_KEY}:`);
  const res = await fetch("https://api.xendit.co/v2/invoices", {
    method: "POST",
    headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      external_id: o.ref,
      amount: o.amount,
      currency: o.currency,
      description: o.description,
      invoice_duration: 86400,
      // USD invoices can only be paid by card.
      payment_methods: o.currency === "USD" ? ["CREDIT_CARD"] : methods(),
      success_redirect_url: o.successUrl,
      failure_redirect_url: o.failureUrl,
      ...(o.email ? { payer_email: o.email } : {}),
    }),
  });
  const data = (await res.json().catch(() => ({}))) as { invoice_url?: string; message?: string };
  if (!res.ok || !data.invoice_url) throw new Error(`Xendit invoice failed: ${res.status} ${data.message ?? ""}`);
  return data.invoice_url;
}

// Constant-time compare of the callback token.
export function verifyXenditCallback(token: string | null): boolean {
  const expected = process.env.XENDIT_WEBHOOK_TOKEN ?? "";
  if (!token || !expected || token.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < token.length; i++) diff |= token.charCodeAt(i) ^ expected.charCodeAt(i);
  return diff === 0;
}
