// The buyers' wallet, the same in Discord and Telegram (handoff from the JoSe chat, 24 Dec 2026). The balance lives on
// the account server only: the bots ask for it and show it, and never keep or count it. Pure functions, no I/O.
import { rupiah } from "./jose-ui";
import type { Lang } from "./text";

export const MONTH_PRICE = 20_000; // what one month takes from the balance, without the unique digits of a QR
export const TOPUPS = [20, 60, 100, 200]; // the buttons, in thousands of rupiah

export interface WalletLine {
  at: number; // milliseconds
  amount: number; // rupiah; money going out is negative
  what: "topup" | "buy" | "renew" | "refund";
}
export interface Wallet {
  balance: number;
  history: WalletLine[]; // at most 20, the newest first
}
export interface TopUpRefused {
  result: "bad_amount";
  min: number;
  max: number;
  step: number;
}
export type WalletPay = { result: "done"; order: string } | { result: "not_enough"; balance: number; price: number } | { result: "cannot_renew" };
export interface TopUpDone {
  result: "topup";
  added: number;
  balance: number;
}

// One number per "pay from balance" button, so that pressing it twice takes the money once. 16 characters.
export const newRequest = (): string => btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(12)))).replace(/\+/g, "-").replace(/\//g, "_");

// The QR of a top-up carries the chosen amount plus unique digits under 1.000.
export const chosenAmount = (qrAmount: number): number => Math.floor(qrAmount / 1000) * 1000;

export const whatText = (lang: Lang, what: WalletLine["what"]): string =>
  ({
    topup: { id: "Isi saldo", en: "Top-up" },
    buy: { id: "Beli JoSe", en: "JoSe, 1 month" },
    renew: { id: "Perpanjang", en: "Renewal" },
    refund: { id: "Saldo dikembalikan", en: "Balance returned" },
  })[what]?.[lang] ?? what;

export const signed = (lang: Lang, amount: number): string => `${amount < 0 ? "−" : "+"}${rupiah(lang, Math.abs(amount))}`;
