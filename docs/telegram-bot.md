# JoSe shop in Telegram

The second shop for JoSe, next to the one in Discord ([discord-bot.md](discord-bot.md), "Selling JoSe"). It runs in the
same Worker. The account server (Worker `jose-akun`) makes the sale, the amount and the QR picture and reads the money;
this bot only shows and sends. Orders, codes and accounts live on the account server, so nothing is lost if Telegram
closes the bot.

## What a buyer does

1. Opens the bot and presses **Mulai**: picture, price, **Beli 1 bulan**, **Perpanjang 1 bulan**, **Grup JoSe**,
   **English**.
2. **Beli** sends the QR at once, with the amount filled in, good for 15 minutes. Under it: **Saya sudah bayar** and
   **QR baru** (replaces the picture in the same message).
3. Five minutes before the QR runs out, one reminder.
4. The code arrives within about a minute of paying, with **Unduh JoSe**.

The language follows the client (`language_code` "id" gives Indonesian, anything else English).

## The group

The bot is admin there with **Delete messages** only. It removes messages that hold a purchase code, answers `/beli`
and `/start` with one button to the private chat, and posts the message to pin when an admin types `/pasang`. New
version news sent with `/rilis` in Discord is also posted in the group. QR codes and purchase codes never go to a
group.

## The owner

"Saya sudah bayar" with nothing read makes one card in the Discord channel `#pesanan-jose` with **Uang masuk, kirim**.
Only the server owner can press it. A buyer who blocked the bot after paying also makes a card; the code goes out by
itself once they unblock.

## Settings (Cloudflare > Workers > jompt > Settings > Variables and Secrets)

| Name | Kind | What it does |
| --- | --- | --- |
| `TELEGRAM_BOT_TOKEN` | Secret | The bot's token from @BotFather. Without it everything Telegram is off. |
| `TELEGRAM_GROUP` | variable in `wrangler.jsonc` | The public group, `josebyjompt` or its `https://t.me/` link. Without it there is no **Grup JoSe** button and no news. |
| `TELEGRAM_JUAL` | Secret | `tidak` takes the buy buttons away. Paid orders still get their codes. Delete it to sell again. |

Type the token yourself, in the dashboard or with `npx wrangler secret put TELEGRAM_BOT_TOKEN --name jompt`. Never put
it in a chat, a file or git. Plain variables set in the dashboard are wiped by the next deploy, so use a Secret there.

The bot also needs the service binding `JOSE_TELEGRAM` (service `jose-akun`, entrypoint `BotTelegram`) in
`wrangler.jsonc`. Add it only once that entrypoint is deployed: a deploy naming a missing entrypoint fails.

## Setup, in order

1. @BotFather: `/newbot`, name **JoSe**, a username ending in `bot`. Then `/setuserpic` with the JoSe logo.
2. Store the token as above.
3. Make the public group **JoSe by Jompt**, add the bot as admin with **Delete messages** only, set `TELEGRAM_GROUP`.
4. Add the `JOSE_TELEGRAM` binding and push. Within 10 minutes the cron sets the webhook by itself (its secret header
   is made from the token, so there is nothing else to set).
5. In the group type `/pasang` and pin the message it posts.
6. Buy once, with JoSe Admin open.

## Files

| File | What is in it |
| --- | --- |
| `app/api/telegram/route.ts` | The webhook. Refuses anything without the secret header, answers at once. |
| `app/api/telegram/cron/route.ts` | Every minute: codes, then reminders. Every 10 minutes: the webhook. |
| `lib/telegram-bot/handle.ts` | One update, taken once; private chat or group. |
| `lib/telegram-bot/shop.ts` | Start screen, buying, New QR, I have paid. |
| `lib/telegram-bot/deliver.ts` | Sending codes and reminders. |
| `lib/telegram-bot/group.ts` | The group rules. |
| `lib/telegram-bot/owner.ts`, `cards.ts` | The owner's cards in Discord. |
| `lib/telegram-bot/ui.ts` | Every text and button. |
| `lib/telegram-bot/akun.ts` | The door to the account server. |
| `lib/telegram-bot/store.ts` | Tables `telegram_updates` and `telegram_orders`: no codes, no email addresses. |

## Good to know

- Telegram's terms ask for Stars for digital goods. The owner chose QR anyway. If Telegram warns the bot, set
  `TELEGRAM_JUAL` to `tidak` first.
- The bot cannot read its old messages, so it keeps each order's language, buyer name and QR message in the database.
- A code is reported to the account server as sent only when Telegram accepted the message.

## Checks

`npm run telegram:check`: a stand-in for the account server, a fake Telegram and a fake Discord. No network.
