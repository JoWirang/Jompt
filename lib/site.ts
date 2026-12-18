import { PRD_PACK } from "@/lib/prd/config";

// Facts shown on the pricing and legal pages. Contact details come from
// build-time variables so the pages never show a made-up address.
export const SITE = {
  name: "Jompt",
  url: "https://jompt.my.id",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "rizkirifaldi0602@gmail.com",
  whatsapp: process.env.NEXT_PUBLIC_CONTACT_WHATSAPP ?? "", // digits only, e.g. 6281234567890
  github: "https://github.com/JoWirang/Jompt/issues",
  updated: "8 December 2026",
};

// Approximate rupiah per US dollar, only for the "≈ $" hint shown to buyers.
// Payments are always charged in rupiah.
const APPROX_IDR_PER_USD = 16700;

export const money = {
  approxUsd: "≈ $" + (PRD_PACK.priceIDR / APPROX_IDR_PER_USD).toFixed(2),
  tokens: PRD_PACK.tokens,
  idr: "Rp " + PRD_PACK.priceIDR.toLocaleString("id-ID"),
  usd: "$" + PRD_PACK.priceUSD,
};
