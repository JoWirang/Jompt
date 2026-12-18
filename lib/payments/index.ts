import "server-only";
import { q } from "@/lib/db";
import { PRD_PACK } from "@/lib/prd/config";
import { createMidtransCheckout, fetchMidtransStatus, midtransOutcome, midtransReady } from "./midtrans";
import { createXenditInvoice, xenditReady, xenditUsdEnabled } from "./xendit";

export type Currency = "IDR" | "USD";
export type PaymentProvider = "midtrans" | "xendit";

// PAYMENT_PROVIDER picks the gateway (default midtrans, which accepts individuals).
export function paymentProvider(): PaymentProvider {
  return process.env.PAYMENT_PROVIDER === "xendit" ? "xendit" : "midtrans";
}

// Which currencies can be paid right now. Empty = buying is not open yet.
export function availableCurrencies(): Currency[] {
  if (paymentProvider() === "xendit") {
    if (!xenditReady()) return [];
    return xenditUsdEnabled() ? ["IDR", "USD"] : ["IDR"];
  }
  // Midtrans charges in rupiah only; foreign cards are converted by the card issuer.
  return midtransReady() ? ["IDR"] : [];
}

// Record a pending payment and return the provider's checkout URL.
export async function startCheckout(opts: {
  userId: string;
  email: string | null;
  name: string | null;
  currency: Currency;
  origin: string;
}): Promise<string> {
  if (!availableCurrencies().includes(opts.currency)) throw new Error("This currency is not available.");
  const provider = paymentProvider();
  const amount = opts.currency === "IDR" ? PRD_PACK.priceIDR : PRD_PACK.priceUSD;
  const ref = `jompt-${crypto.randomUUID()}`;
  await q(
    `insert into prd_payments (user_id, provider, provider_ref, currency, amount, tokens) values ($1, $2, $3, $4, $5, $6)`,
    [opts.userId, provider, ref, opts.currency, amount, PRD_PACK.tokens],
  );
  const description = `Jompt ${PRD_PACK.tokens} PRD tokens`;
  if (provider === "midtrans") {
    return createMidtransCheckout({
      ref,
      amount,
      email: opts.email,
      name: opts.name,
      itemName: description,
      finishUrl: `${opts.origin}/account?paid=1`,
    });
  }
  return createXenditInvoice({
    ref,
    amount,
    currency: opts.currency,
    email: opts.email,
    description,
    successUrl: `${opts.origin}/account?paid=1`,
    failureUrl: `${opts.origin}/account?paid=0`,
  });
}

// Each checkout calls the payment gateway, so one account may not keep more than
// a handful of unpaid orders open at once.
export async function tooManyPendingCheckouts(userId: string): Promise<boolean> {
  const [r] = await q<{ n: number }>(
    `select count(*)::int as n from prd_payments where user_id = $1 and status = 'pending' and created_at > now() - interval '10 minutes'`,
    [userId],
  );
  return (r?.n ?? 0) >= 5;
}

// Look up the amount we asked for, to check a notification against it.
export async function expectedAmount(provider: string, ref: string): Promise<number | null> {
  const [r] = await q<{ amount: string }>(`select amount from prd_payments where provider = $1 and provider_ref = $2`, [provider, ref]);
  return r ? Number(r.amount) : null;
}

// Mark a payment paid and add its tokens, in one statement. Safe to repeat.
export async function creditPayment(provider: string, ref: string): Promise<boolean> {
  const rows = await q(
    `with p as (
       update prd_payments set status = 'paid', paid_at = now()
       where provider = $1 and provider_ref = $2 and status <> 'paid'
       returning user_id, tokens)
     update prd_users u set paid_tokens = u.paid_tokens + p.tokens from p where u.id = p.user_id returning u.id`,
    [provider, ref],
  );
  return rows.length > 0;
}

export async function markPayment(provider: string, ref: string, status: "failed" | "expired"): Promise<void> {
  await q(`update prd_payments set status = $3 where provider = $1 and provider_ref = $2 and status = 'pending'`, [provider, ref, status]);
}

// Backup for a missed notification: look at this user's recent pending orders,
// ask Midtrans what happened, and credit the ones that were paid. Safe to run
// on every page view; crediting is idempotent.
export async function syncPendingPayments(userId: string): Promise<void> {
  if (paymentProvider() !== "midtrans" || !midtransReady()) return;
  const pending = await q<{ provider_ref: string; amount: string }>(
    `select provider_ref, amount from prd_payments
     where user_id = $1 and provider = 'midtrans' and status = 'pending' and created_at > now() - interval '2 days'
     order by created_at desc limit 5`,
    [userId],
  );
  for (const p of pending) {
    try {
      const n = await fetchMidtransStatus(p.provider_ref);
      if (!n) continue;
      const outcome = midtransOutcome(n);
      if (outcome === "paid") {
        if (Number(n.gross_amount) === Number(p.amount)) await creditPayment("midtrans", p.provider_ref);
        else console.error("Midtrans amount mismatch", p.provider_ref, n.gross_amount, p.amount);
      } else if (outcome === "failed" || outcome === "expired") {
        await markPayment("midtrans", p.provider_ref, outcome);
      }
    } catch (err) {
      console.error("Midtrans status check failed", p.provider_ref, err);
    }
  }
}
