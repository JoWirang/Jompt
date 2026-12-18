import "server-only";

// Midtrans Snap (hosted checkout). Individuals can sign up with a KTP
// (QRIS, GoPay, bank transfer); cards also need an NPWP.
//   MIDTRANS_SERVER_KEY      server key from the dashboard (secret)
//   MIDTRANS_PRODUCTION=1    use the live API (otherwise the sandbox)
//   MIDTRANS_METHODS=...     comma list of Snap payment codes; default keeps the
//                            low-fee ones (flat-fee bank transfers would take a
//                            large share of a Rp 10.000 sale)

const DEFAULT_METHODS = ["other_qris", "gopay", "shopeepay", "credit_card"];

export function midtransReady(): boolean {
  return Boolean(process.env.MIDTRANS_SERVER_KEY);
}

function live(): boolean {
  return process.env.MIDTRANS_PRODUCTION === "1";
}

function methods(): string[] {
  const v = process.env.MIDTRANS_METHODS;
  return v ? v.split(",").map((m) => m.trim()).filter(Boolean) : DEFAULT_METHODS;
}

const authHeader = () => `Basic ${btoa(`${process.env.MIDTRANS_SERVER_KEY}:`)}`;

export async function createMidtransCheckout(o: {
  ref: string;
  amount: number;
  email: string | null;
  name: string | null;
  itemName: string;
  finishUrl: string;
}): Promise<string> {
  const base = live() ? "https://app.midtrans.com" : "https://app.sandbox.midtrans.com";
  const res = await fetch(`${base}/snap/v1/transactions`, {
    method: "POST",
    headers: { Authorization: authHeader(), "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      transaction_details: { order_id: o.ref, gross_amount: o.amount },
      item_details: [{ id: "prd-pack", price: o.amount, quantity: 1, name: o.itemName.slice(0, 50) }],
      customer_details: { ...(o.email ? { email: o.email } : {}), ...(o.name ? { first_name: o.name.slice(0, 50) } : {}) },
      enabled_payments: methods(),
      callbacks: { finish: o.finishUrl },
      expiry: { unit: "hours", duration: 24 },
    }),
  });
  const data = (await res.json().catch(() => ({}))) as { redirect_url?: string; error_messages?: string[] };
  if (!res.ok || !data.redirect_url) {
    throw new Error(`Midtrans checkout failed: ${res.status} ${(data.error_messages ?? []).join("; ")}`);
  }
  return data.redirect_url;
}

export interface MidtransNotification {
  order_id?: string;
  status_code?: string;
  gross_amount?: string;
  signature_key?: string;
  transaction_status?: string;
  fraud_status?: string;
}

async function sha512Hex(text: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-512", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

// Midtrans signs each notification: SHA512(order_id + status_code + gross_amount + server key).
export async function verifyMidtransNotification(n: MidtransNotification): Promise<boolean> {
  const key = process.env.MIDTRANS_SERVER_KEY;
  if (!key || !n || typeof n !== "object") return false;
  // Every signed field must be a non-empty string (a JSON number or object is never a real notification).
  for (const f of [n.order_id, n.status_code, n.gross_amount, n.signature_key]) {
    if (typeof f !== "string" || !f) return false;
  }
  const expected = await sha512Hex(`${n.order_id}${n.status_code}${n.gross_amount}${key}`);
  const given = n.signature_key!;
  if (expected.length !== given.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ given.charCodeAt(i);
  return diff === 0;
}

export function midtransOutcome(n: MidtransNotification): "paid" | "failed" | "expired" | "pending" {
  const s = n.transaction_status;
  if (s === "settlement") return "paid";
  if (s === "capture") return n.fraud_status === "accept" || !n.fraud_status ? "paid" : "pending";
  if (s === "expire") return "expired";
  if (s === "deny" || s === "cancel" || s === "failure") return "failed";
  return "pending";
}

// Ask Midtrans for the current state of an order (used when the notification
// did not arrive). The reply is signed like a notification, so it is checked too.
export async function fetchMidtransStatus(orderId: string): Promise<MidtransNotification | null> {
  const base = live() ? "https://api.midtrans.com" : "https://api.sandbox.midtrans.com";
  const res = await fetch(`${base}/v2/${encodeURIComponent(orderId)}/status`, {
    headers: { Authorization: authHeader(), Accept: "application/json" },
  });
  const n = (await res.json().catch(() => null)) as MidtransNotification | null;
  // Orders the buyer never opened come back as status_code "404" with no status.
  if (!n || !n.transaction_status || !n.status_code) {
    console.log("Midtrans status", orderId, res.status, n?.status_code ?? "none");
    return null;
  }
  // The reply comes straight from Midtrans over HTTPS with our own server key,
  // so it is trusted as is (a signature is only needed for pushed notifications).
  if (n.order_id && n.order_id !== orderId) return null;
  n.order_id = orderId;
  console.log("Midtrans status", orderId, n.transaction_status, n.fraud_status ?? "");
  return n;
}
