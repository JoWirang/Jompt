# JoSe in Telegram

The Telegram side of JoSe, next to the one in Discord ([discord-bot.md](discord-bot.md), "JoSe"). It runs in the same
Worker. JoSe is **free for members** of the Jompt group: one code per person and laptop, and it does not run out.
The account server (Worker `jose-akun`) makes and keeps the codes; nothing is sold.

## What a member does

1. Opens the bot and presses **Start**: the menu (banner with the cat, **Dapatkan JoSe gratis**, **Produk**,
   **Profil**, **Grup Jompt**, **English**).
2. **Dapatkan JoSe gratis**: the bot asks Telegram (`getChatMember`) whether they are in the group. Creator,
   administrator, member, or restricted and still in: the code, with the three steps, **Unduh JoSe**, **Salin kode**.
   Not in the group: **Gabung grup** and **Sudah gabung**. When the check fails there is no code.
3. Asking again shows the same code (`/recover` too). A used code says so, for a forgotten password.

The language follows the client (`language_code` "id" gives Indonesian, anything else English).

## The menu

`/start`, `/products`, `/profile`, `/recover` are in Telegram's "/" menu. Each screen is one picture
(`public/jose/menu/<screen>-<id|en>.jpg`) with a caption and buttons; moving between them changes the same message.
Every text speaks as the bot's cat (a face at the start, "🐾 Jompt Cat" at the end). Buttons of the shop that still
stand in old chats give the code or show the first screen.

## The group

The bot is admin there with **Delete messages** only (it also needs to be admin to look up members). It greets
whoever joins, with the button to the private chat, removes
messages that hold a JoSe code, answers `/jose`, `/beli` and `/start` with one button to the private chat, and posts
the message to pin when an admin types `/pasang`. News sent with `/rilis` in Discord is also posted in the group.
A code never goes to a group.

What the group reads is in Indonesian, one language per message. Under the greeting, **English** opens a small window
that only the presser sees (Telegram allows 200 characters there). Under the pinned message, **English** opens the
private chat (`/start aturan-en`), which shows the same text in English.

## News of a new version

Every 10 minutes (`/api/telegram/release`, `release.ts`), **only while `JOSE_RELEASE_TELEGRAM` is `on`**: the bot asks
the account server whether a version has not been told in Telegram yet (counted apart from Discord), posts it once in
the group in Indonesian with **Unduh JoSe**, **English** and **Dapatkan JoSe gratis**, and only then calls
`releaseTold`. **English** opens the private chat (`/start rilis-en-1-2-1`), which answers in English. A bot cannot
read a group's history, so the version is noted in table `telegram_news` before it is sent and never sent twice. A
refusal from Telegram is tried again by the next run; a send that got no answer is not. Both kinds of trouble that
need the owner are told once by private message in Discord. A version the owner sent with `/rilis` is noted too.
`POST /api/discord/setup {"actions":["telegram-release-preview"]}` answers with the words the group would get, and
sends nothing.

## Settings (Cloudflare > Workers > jompt > Settings > Variables and Secrets)

| Name | Kind | What it does |
| --- | --- | --- |
| `TELEGRAM_BOT_TOKEN` | Secret | The bot's token from @BotFather. Without it everything Telegram is off. |
| `JOSE_RELEASE_TELEGRAM` | variable in `wrangler.jsonc` | `on` lets the bot announce new JoSe versions in the group by itself. |
| `TELEGRAM_GROUP` | variable in `wrangler.jsonc` | The public group, `josebyjompt` or its `https://t.me/` link. Without it there is no **Grup Jompt** button, no news, and no code (membership cannot be checked). |

Type the token yourself, in the dashboard or with `npx wrangler secret put TELEGRAM_BOT_TOKEN --name jompt`. Never put
it in a chat, a file or git. Plain variables set in the dashboard are wiped by the next deploy, so use a Secret there.
The Secret `TELEGRAM_JUAL` of the shop is no longer read and can be deleted.

The bot also needs the service binding `JOSE_TELEGRAM` (service `jose-akun`, entrypoint `BotTelegram`), which is in
`wrangler.jsonc`. A deploy naming a missing entrypoint fails.

## Setup, in order

1. @BotFather: `/newbot`, a username ending in `bot`. Then `/setuserpic` with the logo.
2. Store the token as above.
3. Make the public group (it is **Jompt**, t.me/Jompts), add the bot as admin with **Delete messages** only, set `TELEGRAM_GROUP`.
4. Within 10 minutes of the token being stored the cron sets the webhook, the commands and the bot's description.
5. In the group type `/pasang` and pin the message it posts.

## Files

| File | What is in it |
| --- | --- |
| `app/api/telegram/route.ts` | The webhook. Refuses anything without the secret header, answers at once. |
| `app/api/telegram/cron/route.ts` | Every 10 minutes: the webhook, the commands and the bot's description. |
| `lib/telegram-bot/handle.ts` | One update, taken once; private chat or group. |
| `lib/telegram-bot/chat.ts` | Commands and button presses in the private chat. |
| `lib/telegram-bot/code.ts` | The membership check and the code. |
| `lib/telegram-bot/menu-ui.ts`, `menu.ts` | The menu screens. |
| `lib/telegram-bot/group.ts` | The group rules. |
| `lib/telegram-bot/release.ts` | News of a new version (`app/api/telegram/release/route.ts`). |
| `lib/telegram-bot/ui.ts` | Every text and button. |
| `lib/telegram-bot/setup.ts` | The webhook, the commands, the description. A description the owner wrote is left alone. |
| `lib/telegram-bot/akun.ts` | The door to the account server. |
| `lib/telegram-bot/store.ts` | Tables `telegram_updates` (updates taken) and `telegram_news` (version news sent). |

## Checks

`npm run telegram:check`: a stand-in for the account server and a fake Telegram. No network.
