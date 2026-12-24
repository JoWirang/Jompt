# The Jompt Discord bot

A small bot for the Jompt Discord server. It runs inside the website's Cloudflare Worker: no VPS, no extra
service, no always-on process. Discord calls the site over HTTPS when somebody presses a button or uses a command,
and Cloudflare cron triggers wake the site for the scheduled work.

## What members see

Nobody has to type a command. The setup posts one panel with buttons in each channel:

| Channel | Buttons |
| --- | --- |
| `#prompt-lab` | Find a template (small form), Surprise me, My tokens, Get free tokens, Leaderboard |
| `#prompt-requests` | Request a template (form) |
| `#showcase` | Submit my build (form), Leaderboard |
| `#bug-report` | Report a bug (form) |
| `#welcome` | Free tokens, find prompts, short rules, send to my DMs, A friend invited me |

Slash commands are shortcuts: `/prompt` (query, type, style, private), `/jompt`, `/token`, `/rank`, and for admins
`/event`, `/stats`, `/reel`, `/rilis`, `/tanya` (and `/release`, `/ask`, the English names of the last two), and for buyers `/sambung` (`/connect`). They work in any server channel the member can write in, not in DMs. Searches and token balances are answered privately. Replies follow the member's Discord
language (English or Indonesian); the public panels and posts are in English.

## Features

| Feature | How it works |
| --- | --- |
| Template search | The same engine as the cat helper (English and Indonesian, typos, short forms). Up to 5 results with preview and link, and a **More** button. |
| Token balance | Shows the free and paid Spec tokens of the Jompt account connected with *Connect Discord*. |
| Template requests | Posted in `#prompt-requests` with a number and a status. Mods (Couch Guard, or Manage Server / Moderate Members) press **In progress**, **Done** or **Decline**. 3 requests a day per member. |
| Showcase | Title and https link, posted in `#showcase` with a first 🔥 reaction. 3 a day. +10 points. |
| Weekly build challenge | Every new ISO week a theme is posted in `#weekly-challenge`. The showcase post with the most 🔥 from the week before wins the Arlene role and 3 bonus tokens. |
| Points and ranks | 1 per message (5 a day at most), 2 per reaction received (10 per message at most), 10 per showcase. 50 points = Lasagna Cat, 150 = Nermal (members with the Kitten role). Roles are only added, never removed. |
| Token events | `/event tokens slots [hours] [title]` posts a **Claim tokens** button. A claim needs the Kitten role, a Discord account at least 7 days old and a connected Jompt account; one claim per member per event. |
| Welcome DM | Within 10 minutes of joining: how to get tokens, short rules, where to go. |
| Referrals | A newcomer (joined in the last 14 days, account 7+ days old) presses **A friend invited me** and picks who. Once both have connected Discord on the site, the inviter gets +1 token, at most 5 a month. |
| Monthly badge | The most voted showcase of the month gets the **Best Showcase** role until the next month. |
| Fulfilled requests | Pressing **Done** announces the request in `#announcements` and DMs the member who asked. |
| Instagram | `/reel url caption` posts a reel or post in `#announcements`. |
| Numbers | `/stats` (private) and a weekly summary in `#mod-log`: members, Kitten share, connected accounts, Spec use, searches, showcases, requests, tokens, AutoMod alerts. |
| Safety | At most 100 tokens a day are handed out by the bot (`DISCORD_DAILY_TOKEN_CAP`). Claims, grants, promotions, status changes and admin actions are written to table `discord_log` and `#mod-log`. |
| Bug reports | Posted in `#bug-report`. With `GITHUB_ISSUES_TOKEN` set the report also becomes a GitHub issue (the form says it is public). Limits: account 7+ days old, at least 20 characters and 4 words, the same text only once in 30 days, 2 a day per member, 10 a day in total, and none while 20 `[Discord]` issues are still open. A report over a limit still reaches the channel. Without it, a prefilled link button. |
| New-template notice | After the twice-daily import, one message in `#announcements`: "N new templates", up to 8 previews. |
| AutoMod | Discord's own AutoMod, configured by the bot: spam, mass mentions, suspicious links, slurs and adult content. |
| JoSe buyer area | See the section below: `/rilis`, `/tanya`, `/sambung`, the role Pembeli by itself, selling JoSe, FAQ answers, deleting passwords and purchase codes. |

The site's **+3 tokens** for *Connect Discord* (`lib/discord.ts`) needs server membership, a Discord account at
least 7 days old and the Kitten role. There is no `/claim` command: extra tokens come from events.

The bot talks like the house cat. Card colour and signature are in `lib/discord-bot/look.ts`, the search and
guide wording in `text.ts`, and the other messages next to their code.

## JoSe buyer area

The channels for buyers of JoSe (the Windows app) live in the same server, in two categories whose channels are all
called `jose-…` (an emoji in front is fine): `jose-mulai-di-sini`, `jose-aturan`, `jose-pengumuman`, `jose-faq`,
`jose-tanya-jawab`, `jose-saran`, `jose-ngobrol`. They are visible to the role **Pembeli** only, which buyers get with `/sambung` (or the owner gives by hand).
The bot finds them by name.

| What | How |
| --- | --- |
| `/rilis` (alias `/release`) | Server owner only (checked against the guild's `owner_id`, or `JOSE_OWNER_ID`). A form: version, what is new in Indonesian, what is new in English (optional), download link (optional, https only). It becomes a **private preview** of the real message (two embeds, Indonesian and English, bullets, link, "never send passwords" line) with **Send** and **Cancel**. Send posts it in `jose-pengumuman` once (the draft is claimed in one SQL statement, so a double press posts once; drafts expire after 24 hours). Table `discord_jose_drafts`. Nobody is pinged. |
| `/tanya question` (alias `/ask`) | Answers from the FAQ text with a keyword match (`jose-faq.ts`, no AI). The answer is the FAQ text word for word (on a card titled with the question), in the language of the question. Unsure, or a question about two things: it says so and does not guess. Public in a `jose-…` channel (and then calls the owner, nobody else), private anywhere else. |
| FAQ in `jose-tanya-jawab` | Every 10 minutes the bot reads the last 10 minutes of that channel. A question (a question mark or a question word) that is not a reply, not from the owner and not from a bot gets an answer as a reply, or "I do not know" plus a call to the owner. At most 5 answers and 3 owner calls per run, one reply per person per run. |
| Passwords and purchase codes | Two layers. **Discord AutoMod** rule `Jompt: JoSe secrets` blocks the message before anyone sees it (regex for "password: …", "kode pembelian: …", API keys, `mail:password`; the sender sees a bilingual note; no alert, since an alert would copy the secret into `#mod-log`). It applies to the `jose-…` channels only: every other channel is exempt, so a question about passwords in `#help` is left alone. **The scan** (the same 10-minute read of `jose-tanya-jawab`, `jose-saran`, `jose-ngobrol`) deletes what slipped through (needs **Manage Messages** in those channels), sends the writer a bilingual reminder by DM and notes it in `#mod-log` *without the content* (`discord_log` kind `jose-secret`). The owner is never policed, and AutoMod skips members with Manage Server anyway. A screenshot of a private chat cannot be detected; the rules say not to send one. |
| `/sambung code` (alias `/connect`) | The buyer opens JoSe (Settings, "Role Pembeli", Sambungkan), gets a code such as `D92Z-BSWJ` (one use, 15 minutes) and types it here. Everyone in the server may use it; the answer is always private. The code goes to the JoSe account server through an inner door (below), together with the user id of the signed interaction (never one from an option). Active subscription: the role Pembeli is given at once. Subscription over: no role, and it comes by itself after renewing. Wrong or old code, too many tries, and "server cannot be reached" each have their own answer in Indonesian and English. If giving the role fails the buyer hears it follows within 10 minutes. The typed code is never repeated or logged. |
| Verification channel | When a channel called `verifikasi` exists (emoji in front is fine), the 10-minute run makes one message there (a card) with two buttons (four while JoSe is on sale, see **Selling JoSe** and **The shop menu**) and keeps it up to date (one read per run; edited in place when the text changes, never posted twice). **I bought JoSe** opens a box for the short code and then does exactly what `/sambung` does (`connectWithCode` in `jose-connect.ts`), **I did not buy it** only gives the role that opens the Jompt rooms. That role is **Kitten**, because the +3 bonus, token events, ranks and the bot itself already need it (`VERIFIED_ROLE` in `names.ts`; `JOSE_MEMBER_ROLE_ID` overrides it with an id). Every correct code gives it, an active subscription also gives Pembeli, so a lapsed buyer keeps the Jompt rooms. A pasted purchase code (`JOSE-…`) is never passed to the account server; the answer says which code to use. When Discord refuses a role the answer says so and never claims a room is open. Nothing happens in a server without that channel. The welcome DM points to the channel when it exists. |
| The role by itself | Every 10 minutes (`/api/discord/roles`) the bot asks the account server whose role is not as it should be (at most 20), gives or takes the role (whoever is given Pembeli is given Kitten too, since a buyer from the shop never pressed a verification button; taking Pembeli leaves Kitten), and reports what worked. A run with nothing to do is one call through the door and nothing else (no Discord call, no database). Member left the server (Discord 10007): reported done. 403 (role order or permission): the run stops and reports nothing, the error is logged. 429 or 5xx: not reported, the next run tries again. People who got Pembeli by hand are never touched: the account server only speaks about members who connected. |
| Welcome DM | Has a line for JoSe buyers: start in `#jose-mulai-di-sini` once the Pembeli role is given. |

**The door to the account server.** The JoSe account server is the Worker `jose-akun` in the same Cloudflare account. The site reaches it through the service binding `JOSE_AKUN` (`wrangler.jsonc`, entrypoint `BotDiscord`), an inner door the internet cannot reach: no address, no key, no HTTP route to add. Its methods (`connectMember`, `roleChanges`, `rolesDone`, and `customer`, `openSale`, `placeSale`, `salesToTell`, `salesTold` and `confirmSale` for the shop) are typed in `lib/discord-bot/jose-akun.ts`. The bot never receives an email address, and never asks a member for one or for a purchase code; the only purchase code it handles is the one `salesToTell` returns, which it writes in the buyer's private thread and keeps nowhere else. The server remembers who is connected and who has the role, so the bot has no table for this. Needed in Discord: the bot's role has *Manage Roles* and sits **above** `Pembeli`.

### The shop menu (`jose-menu-ui.ts`, `jose-menu.ts`)

The same six screens as in Telegram: `/start`, `/products`, `/wallet`, `/profile`, `/history`, `/recover`, and the
button **Menu toko** on the `#verifikasi` message (members cannot type commands there). Each answer is private: one
card (Components V2) with a banner, text and buttons, changed in place when moving between screens. **Dompet** shows
the wallet (see "The wallet" below). **Riwayat** reads the table `discord_orders` (order,
member, thread, kind, amount, delivery message; no codes, no email addresses), so it covers sales from this version
on. **Kirim ulang** reads the delivery message in the buyer's own thread and shows it again, only to them.

The shop's texts speak as its cat (a face at the start, "🐾 Jompt Cat" at the end), in both bots.

### Is JoSe Admin running? (`jose-admin.ts`)

Payments are only read while JoSe Admin runs on the owner's computer. It reports to the account server about once a
minute, and the server says when it last heard from it: `adminSeen` (milliseconds, `null` for never) on the answers of `openSale`, `salesToTell` and
`salesEnding`, on both doors.

- **While the server does not send it, or says `null`** (never heard of JoSe Admin, as right after the server went
  online): each new order (both shops) puts one card in `#pesanan-jose` that mentions the owner, so that JoSe Admin can
  be started. Buyers are not told that the check is off.
- **Once it does**: silent for more than 2.5 minutes (two reports missed) means off, and **nothing can be paid** in
  either shop: buying, renewing, topping up, **QR baru** and paying from the wallet answer "pembayaran lagi ditutup".
  No sale is made and no reminder is sent. The owner gets one card, and one more when it is back. The per-order card
  stops.
- **Just after it goes off** (the runs of the next 5 minutes), the QRs still in chats are taken back: the picture is
  removed by editing the message, so nobody is notified, **Saya sudah bayar** and **QR baru** stay, and a reminder is
  deleted. In Telegram the QR picture is swapped for the cat. Threads and orders of the last 7 days are looked at, at
  most 8 threads in Discord and 20 QRs a run in Telegram. A screenshot of a QR can still be paid; **Saya sudah bayar**
  then says it is checked by hand.

### Selling JoSe (`jose-shop.ts`, `jose-deliver.ts`)

Sales are automatic. The account server makes the sale, its amount and the QR picture, and sees the money coming in
(JoSe Admin on the owner's computer reads the payment notifications). The bot only shows the QR and writes the answer.
The third button, **Saya ingin beli JoSe**, is on the `#verifikasi` message while there is a channel `pesanan-jose`.

1. **Offer** (private): what JoSe is, three screenshots (`public/jose/<name>-<id|en>.webp`), the price, **Beli 1
   bulan** and **Perpanjang 1 bulan**. Renewing is offered even when `customer()` says `canRenew: false`. When it says
   yes: **Perpanjang 1 bulan** first (with the end date) and **Beli untuk akun lain**.
2. **Beli / Perpanjang**: `openSale({ user, renew })`. The same unpaid sale comes back for 3 days, with 15 fresh
   minutes. The bot makes a **private thread** under `#verifikasi` (buyer, bot, owner; further invites off), tells the
   server (`placeSale`) before anything else, and posts the QR picture with the amount, until when it is good (Discord
   time, so the countdown runs by itself) and two buttons. Pressing again leads to the same thread with a new QR
   message there, and the older one is deleted. A deleted thread or a QR that was never sent is made good. `no_qris` and `busy` show "the shop cannot be
   opened"; any other failure is tried once more first. `cannot_renew` (the account is not connected to this
   Discord yet) shows both ways, with **Beli 1 bulan**: connect with `/sambung` and renew again, or, when JoSe is locked,
   buy and enter the code with the same email and password.
   **QR baru** calls `openSale` again for the buyer the message names, posts the new QR at the end of the thread and
   deletes the old QR and its reminder. Something already paid is delivered instead, so no second sale is opened. A payment after the 15 minutes
   is still recognised: the bot never cancels anything.
3. **Sending the code** (`deliverSales`, every minute through `/api/discord/sales`, and on each press below):
   `salesToTell()`, write each answer in its thread (making the thread when there is none), delete the QR and the
   reminder, then `salesTold()` for those that were really written. A failed write comes again in the next run. A code
   is never written twice in a thread, and never logged. A run handles 4 sales (the Worker's 50-call limit). A paid
   sale without a thread is left alone for 90 seconds, because the button that paid it from the wallet is making one.
   Once a sale is written the owner is taken out of its thread, so that only open sales stay in their channel list; a
   thread made only now never has them. The owner can still open any of them from **Threads** in `#verifikasi`, but
   gets no notification from it unless mentioned.
   **Reminder** (the same minute, after the delivery): `salesEnding()` names the unpaid QRs with 5 minutes left. The
   bot writes in the thread, mentioning the buyer only, with **QR baru**, then `salesReminded()` for those written. A
   deleted thread counts as reminded. The server keeps who has been reminded: one reminder per QR.
4. **Saya sudah bayar** looks at once. If nothing has been seen the buyer is told the code comes by itself, and one
   card goes to `#pesanan-jose` (buyer, amount, thread) with **Uang masuk, kirim**, for when the owner's computer is
   off. However often it is pressed, one card per sale.
5. **Uang masuk, kirim**: only the server owner's press counts (the id of the signed interaction; anyone else gets a
   refusal and `confirmSale` is not called). `done`: written as in step 3 and the card says "Terkirim". `held`: the
   month cannot be added to any account, the buyer gets nothing, the card offers **Kirim kode baru**
   (`asNew: true`). `unknown`: the sale is older than 90 days. A card whose sale the minute run delivers loses its
   button by itself.

A buyer who cannot pay writes in their thread, where the owner is. There is no spare QR, and nothing has to be pinned
in `#pesanan-jose`.

The bot's only table is the list of orders (`discord_orders`). The Pembeli and Kitten roles arrive through the 10-minute role run once the buyer signs in with
the code: no second code. Every screen is a card built in `jose-ui.ts` (texts included), with a footer showing the
step (🐾 Pilih, 😺 Bayar, ○ Dicek, ○ Selesai) while paying. Nothing is said about refunds (not decided).

Permissions needed: `pesanan-jose` hidden from `@everyone` and every role except the bot (View Channel, Send
Messages, Embed Links, Attach Files, Read Message History); on `#verifikasi` the bot also needs **Create Private
Threads**, **Send Messages in Threads** and **Attach Files** (the QR), and `@everyone` may **Send Messages in Threads**
but still not in the channel. Anyone with *Manage Threads* there can read the order threads, so no other role should
have it.

The seller's own purchase codes (`JOSE-7K2M-QX9P-4HTB`: four groups of four, no I, L, O, 0 or 1, any case) are built in: both layers delete them. For other codes (Mayar's, format not seen yet) the scan guesses the shape
(`ABCD-1234-EFGH`, uppercase groups with a letter and a digit) and both layers catch "kode pembelian: …" with a digit
in it. Set the variable to a JavaScript regular expression (e.g. `JOSE-\d{6}`) and both layers use it; look-around,
back-references and nested repeats are refused.

**Keeping itself in step.** The 10-minute run also compares the server's slash commands with the code (one GET) and
registers them when they differ, and once an hour makes or updates the AutoMod rule (exempt channels are recomputed
when channels are added). No admin secret is needed for that. `JOSE_AUTOMOD=off` stops the AutoMod part.

**Database use.** An empty window reads Discord only (no database, so Neon is not kept awake). The database is used
when the bot deletes something, sends an announcement or saves a draft.

**Permissions** the bot needs there, nothing more: View Channel, Send Messages, Embed Links, Read Message History in
the JoSe categories (explicit overrides, because the channels are hidden from `@everyone`), and **Manage Messages** in
the `jose-…` category (not server-wide). **Manage Server** is only needed for the first AutoMod rule and the command
registration check; **Manage Channels** only for `provision`. After the rule exists they can be taken away (the rule
keeps working without the bot). Never Administrator.

The same JoSe is also sold in Telegram, see [telegram-bot.md](telegram-bot.md). Its owner cards land in the same
`#pesanan-jose`.

### The wallet (`jose-wallet.ts`, `jose-shop.ts`)

The balance lives on the account server (`wallet`, `openTopUp`, `payFromWallet`); the bot keeps and counts nothing of
it. Discord and Telegram balances are separate.

- **Dompet** (`/wallet`, the menu): balance, last five lines, **Beli**, **Perpanjang** and top-up buttons (Rp 20.000,
  60.000, 100.000, 200.000).
- **Isi saldo**: a private thread like a purchase, with a QR for the chosen amount plus unique digits; all of it goes
  into the balance. "Saldo masuk" is written in the thread through `salesToTell`.
- **Beli / Perpanjang** with at least Rp 20.000: asked first, **Bayar dari saldo** (with a random request number, so
  pressing twice takes the money once) or **Bayar pakai QR**. After paying, the bot makes the thread, calls `placeSale`
  and writes the code there at once; QRs still open for a month are deleted.
- Top-up is closed whenever sales are (no `#pesanan-jose`); a balance can still be seen.
- Nothing is said about refunds or withdrawing a balance (not decided).

## Limits of running without a server

- **The welcome DM can take up to 10 minutes.** Being told of a join at once needs Discord's Gateway, a permanent
  connection; the bot asks for the member list instead. Members with closed DMs get none (the welcome panel says
  the same things).
- **Activity points are counted twice a day** from the last 100 messages of each community channel, not live.
  In a very busy channel some messages are missed.
- **JoSe channels are read every 10 minutes**, the last 10 minutes at a time, newest 50 messages per channel. Free-text
  questions are answered, and what AutoMod did not block is deleted, up to 10 minutes late. A run that never happens
  skips its window. `/rilis` and `/tanya` are instant.
- **Bans, kicks and timeouts stay with people.** The bot never does them.

## Files

| File | Job |
| --- | --- |
| `app/api/discord/interactions/route.ts` | The Interactions Endpoint URL. Checks the Ed25519 signature, then answers. |
| `lib/discord-bot/defer.ts` | Discord allows 3 seconds: anything that needs the database or Discord is answered "thinking…" and finished in the background. |
| `lib/discord-bot/commands.ts` | Command definitions, panels, routing. |
| `lib/discord-bot/community.ts` | Forms, tokens, requests, showcase, leaderboard, events. |
| `lib/discord-bot/search.ts` | Template search answers. |
| `lib/discord-bot/store.ts` | SQL for the community tables (`discord_*`, created automatically). |
| `lib/discord-bot/jobs.ts` | Points, rank roles, referrals, weekly challenge, monthly badge. |
| `lib/discord-bot/welcome.ts` + `app/api/discord/welcome/route.ts` | Welcome DM. |
| `lib/discord-bot/staff.ts`, `audit.ts` | `/stats`, `/reel`, the action log. |
| `lib/discord-bot/provision.ts` | Finds the channels and roles, creates the missing channels, posts the panels. |
| `lib/discord-bot/drops.ts` | New-template notice. |
| `lib/discord-bot/automod.ts` | The four AutoMod rules, plus the JoSe rule (`ensureJoseRule`). |
| `lib/discord-bot/jose.ts` | `/rilis` (form, preview, send) and `/tanya`. |
| `lib/discord-bot/jose-faq.ts` | The FAQ text and the keyword matcher. |
| `lib/discord-bot/jose-secrets.ts` | What looks like a password or a purchase code (scan and AutoMod patterns). |
| `lib/discord-bot/jose-scan.ts` + `app/api/discord/jose/route.ts` | The 10-minute read of the JoSe channels, command and AutoMod sync. |
| `lib/discord-bot/jose-akun.ts` | The door to the JoSe account server (types, the `JOSE_AKUN` binding, the role id). |
| `lib/discord-bot/jose-connect.ts` | `/sambung`, `/connect`, and the code-to-roles answer the verification box shares. |
| `lib/discord-bot/jose-verify.ts` | The verification message in `#verifikasi`, its buttons and the code box. |
| `lib/discord-bot/jose-shop.ts` | Selling JoSe: the offer, the private thread with the QR, the wallet, "I have paid", the owner's button. |
| `lib/discord-bot/jose-wallet.ts` | What both bots know about the wallet: the price, the top-up amounts, the request number. |
| `lib/discord-bot/jose-deliver.ts` + `app/api/discord/sales/route.ts` | The every-minute run that writes paid sales in their threads. |
| `lib/discord-bot/jose-ui.ts` | The shop's cards and texts. |
| `lib/discord-bot/jose-admin.ts` | Whether JoSe Admin is running, for both shops: closing payments, and the owner's alerts. |
| `lib/discord-bot/jose-menu-ui.ts`, `jose-menu.ts`, `jose-orders.ts` | The shop menu and the list of orders. |
| `lib/discord-bot/jose-guild.ts` | The server owner and the channel list, for the JoSe files. |
| `lib/discord-bot/jose-roles.ts` + `app/api/discord/roles/route.ts` | The 10-minute run that gives and takes the role Pembeli. |
| `lib/discord-bot/names.ts` | Channel names without emoji (`slug`), the JoSe channel names. |
| `lib/discord-bot/setup.ts` + `app/api/discord/setup/route.ts` | Setup actions (admin secret). |
| `app/api/discord/tick/route.ts` | Runs the notice and the jobs (admin secret). Called by the cron triggers. |
| `worker.ts` | OpenNext's worker plus the `scheduled` handler. UTC crons: `0 3,15` (notice, points, ranks, referrals), `20 3,15` (weekly, monthly), every minute (paid JoSe sales; every 10th minute also the role Pembeli, welcome DM, then the JoSe channels). |
| `scripts/check-discord-bot.ts` | `npm run discord-bot:check`: offline checks with a fake Discord. |

## Settings (Cloudflare > Workers > jompt > Settings > Variables and Secrets)

Already there from the *Connect Discord* bonus: `DISCORD_CLIENT_ID` (the application id), `DISCORD_CLIENT_SECRET`,
`DISCORD_GUILD_ID`.

| Secret | Where it comes from |
| --- | --- |
| `DISCORD_PUBLIC_KEY` | Developer Portal > General Information > Public Key. |
| `DISCORD_BOT_TOKEN` | Developer Portal > Bot > Reset Token. Paste it straight into Cloudflare. Never in chat, git or a file. |
| `DISCORD_ADMIN_SECRET` | Any random value of 24+ characters. The cron trigger and the setup route use it. |
| `DISCORD_DROPS_CHANNEL_ID` | Optional: overrides where new-template notices go (default: the announcements channel the setup found). |
| `DISCORD_MODLOG_CHANNEL_ID` | Optional: overrides where AutoMod alerts go (default: the mod-log channel). |
| `DISCORD_DROPS_LANG` | Optional: `id` for Indonesian notices (default English). |
| `GITHUB_ISSUES_TOKEN` | Optional: GitHub > Settings > Developer settings > Fine-grained tokens. Only repository `JoWirang/Jompt`, only **Issues: Read and write**. Paste into Cloudflare. |
| `DISCORD_DAILY_TOKEN_CAP` | Optional: tokens the bot may give per day (default 100). |
| `JOSE_PURCHASE_CODE_PATTERN` | Optional: the real format of a JoSe purchase code, as a JavaScript regular expression. |
| `JOSE_OWNER_ID` | Optional: who may use `/rilis` (default: the owner of the server). |
| `JOSE_MEMBER_ROLE_ID` | Optional: the id of the role that opens the Jompt rooms after verifying (default: the role called Kitten). |
| `JOSE_BUYER_ROLE_ID` | Optional: the id of the role Pembeli (default: the role whose name is Pembeli, emoji in front is fine). |
| `JOSE_AUTOMOD` | Optional: `off` stops the bot from making or updating the JoSe AutoMod rule. |

## Setup, in order

1. **Interactions Endpoint URL** (Developer Portal > General Information):
   `https://jompt.my.id/api/discord/interactions`. It only saves if the site answers Discord's signed PING.
2. **Secrets** into Cloudflare (table above).
3. **Invite the bot** (replace `APP_ID`):
   `https://discord.com/oauth2/authorize?client_id=APP_ID&scope=bot+applications.commands&permissions=268520560`
   (View Channels, Send Messages, Embed Links, Add Reactions, Read Message History, Manage Channels, Manage Roles,
   Manage Server).
4. **Server Settings > Roles:** drag the bot's role above Arlene (below Couch Guard), or it cannot give rank roles.
   **Developer Portal > Bot > Privileged Gateway Intents:** switch on *Server Members Intent* (welcome DM, `/stats`)
   and *Message Content Intent* (so points can skip short and repeated messages).
5. **Run the setup** (`$S` is the admin secret):
   ```sh
   setup() { curl -s -X POST https://jompt.my.id/api/discord/setup -H "Authorization: Bearer $S" -H 'content-type: application/json' -d "$1"; }
   setup '{"actions":["check","provision"],"dryRun":true}'   # what it would do, missing permissions
   setup '{"actions":["commands","provision","automod","panels"]}'
   ```
   Run `panels` in its own call (the Worker allows a limited number of calls per request). Re-running is safe:
   commands are overwritten, only missing channels and roles are created, panels are edited in place
   (`"force": true` posts new copies), AutoMod rules named `Jompt: ...` are updated in place. Nothing is deleted
   or renamed.

## Safety notes

- The Interactions route refuses anything without a valid Ed25519 signature made in the last 5 minutes; the admin
  routes need the secret (constant-time compare) and are rate limited per IP.
- The bot token is only sent to `discord.com` in an `Authorization` header and is never logged or returned.
- Anything a member types is shown back without markdown or mentions, and every message has
  `allowed_mentions: none`.
- AutoMod never kicks or bans; it blocks the message and alerts the mod-log channel.
- Bot interactions count against the same per-user limit as the site (`RL_IP`, 30 per minute per Discord user).

## Not built

Automatic Instagram sync (needs an Instagram API token; `/reel` is the manual step) and one-time claim codes
(the +3 *Connect Discord* bonus and token events replace a `/claim` command).
