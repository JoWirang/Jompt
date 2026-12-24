# JoSe shop in Telegram

The second shop for JoSe, next to the one in Discord ([discord-bot.md](discord-bot.md), "Selling JoSe"). It runs in the
same Worker. The account server (Worker `jose-akun`) makes the sale, the amount and the QR picture and reads the money;
this bot only shows and sends. Orders, codes and accounts live on the account server, so nothing is lost if Telegram
closes the bot.

## What a buyer does

1. Opens the bot and presses **Mulai**: the menu (banner with the cat, price, **Beli 1 bulan**, **Perpanjang 1
   bulan**, **Produk**, **Dompet**, **Profil**, **Riwayat**, **Kirim ulang**, **Grup Jompt**, **English**).
2. **Beli** sends the QR at once, with the amount filled in, good for 15 minutes (with enough in the wallet the buyer
   is first asked whether to pay from it). Under it: **Saya sudah bayar** and **QR baru** (a new message at the end of
   the chat; the old QR and its reminder are deleted).
3. Five minutes before the QR runs out, one reminder.
4. The code arrives within about a minute of paying, with **Unduh JoSe**. The paid QR and its reminder are deleted.

At most one unpaid QR stays in a chat, so that no old one is scanned. A message Telegram will not delete (older than
48 hours) loses its buttons instead.

## The wallet

The balance lives on the account server (`wallet`, `openTopUp`, `payFromWallet`); the bot keeps and counts nothing of
it. Telegram and Discord balances are separate.

- **Dompet** (`/wallet`): the balance, the last five lines, **Beli**, **Perpanjang** and top-up buttons (Rp 20.000,
  60.000, 100.000, 200.000).
- **Isi saldo**: a QR for the chosen amount plus unique digits; all of it goes into the balance. "Saldo masuk" comes
  through `salesToTell` like a code does.
- **Beli / Perpanjang** with at least Rp 20.000: one question, **Bayar dari saldo** or **Bayar pakai QR**. The question
  carries a random request number, so pressing twice takes the money once. `not_enough` offers top-up or QR.
- `TELEGRAM_JUAL=tidak` closes top-up too; a balance can still be seen and used.
- Nothing is said about refunds or withdrawing a balance (not decided).

The language follows the client (`language_code` "id" gives Indonesian, anything else English).

## The menu

`/start`, `/products`, `/wallet`, `/profile`, `/history`, `/recover` are in Telegram's "/" menu. Each is one picture
(`public/jose/menu/<screen>-<id|en>.jpg`) with a caption and buttons; moving between them changes the same message.
**Riwayat** lists the orders the bot has
kept. **Kirim ulang** copies the old message that holds the code, so the bot never stores a code.

Every text speaks as the shop's cat (a face at the start, "🐾 Jompt Cat" at the end). The sentences agreed with the
JoSe chat stay as they were.

## The group

The bot is admin there with **Delete messages** only. It removes messages that hold a purchase code, answers `/beli`
and `/start` with one button to the private chat, and posts the message to pin when an admin types `/pasang`. New
version news sent with `/rilis` in Discord is also posted in the group. QR codes and purchase codes never go to a
group.

## The owner

"Saya sudah bayar" with nothing read makes one card in the Discord channel `#pesanan-jose` with **Uang masuk, kirim**.
Only the server owner can press it. A buyer who blocked the bot after paying also makes a card; the code goes out by
itself once they unblock.

The owner is also told about JoSe Admin in that channel. While it is off nothing can be paid and open QRs are taken
back: see "Is JoSe Admin running?" in [discord-bot.md](discord-bot.md).

## Settings (Cloudflare > Workers > jompt > Settings > Variables and Secrets)

| Name | Kind | What it does |
| --- | --- | --- |
| `TELEGRAM_BOT_TOKEN` | Secret | The bot's token from @BotFather. Without it everything Telegram is off. |
| `TELEGRAM_GROUP` | variable in `wrangler.jsonc` | The public group, `josebyjompt` or its `https://t.me/` link. Without it there is no **Grup Jompt** button and no news. |
| `TELEGRAM_JUAL` | Secret | `tidak` takes the buy buttons away. Paid orders still get their codes. Delete it to sell again. |

Type the token yourself, in the dashboard or with `npx wrangler secret put TELEGRAM_BOT_TOKEN --name jompt`. Never put
it in a chat, a file or git. Plain variables set in the dashboard are wiped by the next deploy, so use a Secret there.

The bot also needs the service binding `JOSE_TELEGRAM` (service `jose-akun`, entrypoint `BotTelegram`), which is in
`wrangler.jsonc`. A deploy naming a missing entrypoint fails.

## Setup, in order

1. @BotFather: `/newbot`, name **JoSe**, a username ending in `bot`. Then `/setuserpic` with the JoSe logo.
2. Store the token as above.
3. Make the public group (it is **Jompt**, t.me/Jompts), add the bot as admin with **Delete messages** only, set `TELEGRAM_GROUP`.
4. Within 10 minutes of the token being stored the cron sets the webhook by itself (its secret header is made from
   the token, so there is nothing else to set).
5. In the group type `/pasang` and pin the message it posts.
6. Buy once, with JoSe Admin open.

## Files

| File | What is in it |
| --- | --- |
| `app/api/telegram/route.ts` | The webhook. Refuses anything without the secret header, answers at once. |
| `app/api/telegram/cron/route.ts` | Every minute: codes, then reminders. Every 10 minutes: the webhook. |
| `lib/telegram-bot/handle.ts` | One update, taken once; private chat or group. |
| `lib/telegram-bot/shop.ts` | Commands and button presses, buying, New QR, I have paid. |
| `lib/telegram-bot/menu-ui.ts`, `menu.ts` | The menu screens, and sending a delivered code again. |
| `lib/telegram-bot/deliver.ts` | Sending codes and reminders. |
| `lib/telegram-bot/group.ts` | The group rules. |
| `lib/telegram-bot/owner.ts`, `cards.ts` | The owner's cards in Discord. |
| `lib/telegram-bot/ui.ts` | Every text and button. |
| `lib/telegram-bot/akun.ts` | The door to the account server. |
| `lib/telegram-bot/store.ts` | Tables `telegram_updates` and `telegram_orders`: no codes, no email addresses. |

## Good to know

- Telegram's terms ask for Stars for digital goods. The owner chose QR anyway. If Telegram warns the bot, set
  `TELEGRAM_JUAL` to `tidak` first.
- The bot cannot read its old messages, so it keeps each order's language, buyer name, QR message and reminder message
  in the database.
- A code is reported to the account server as sent only when Telegram accepted the message.

## Checks

`npm run telegram:check`: a stand-in for the account server, a fake Telegram and a fake Discord. No network.
