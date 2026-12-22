# The Jompt Discord bot

A small bot for the Jompt Discord server. It runs inside the website's Cloudflare Worker: no VPS, no extra
service, no always-on process. Discord calls the site over HTTPS when somebody presses a button or uses a command,
and a Cloudflare cron trigger wakes the site twice a day.

## What members see

Nobody has to type a command. The setup posts one panel with buttons in each channel:

| Channel | Buttons |
| --- | --- |
| `#prompt-lab` | Find a template (small form), Surprise me, My tokens, Get free tokens, Leaderboard |
| `#prompt-requests` | Request a template (form) |
| `#showcase` | Submit my build (form), Leaderboard |
| `#bug-report` | Report a bug (form) |
| `#welcome` | Free tokens, find prompts, short rules, send to my DMs |

Slash commands are shortcuts: `/prompt` (query, type, style, private), `/jompt`, `/token`, `/rank`, and
`/event` (admins only). Searches and token balances are answered privately. Replies follow the member's Discord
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
| Bug reports | Posted in `#bug-report` with an **Open as GitHub issue** button (a prefilled link; no GitHub token is stored). |
| New-template notice | After the twice-daily import, one message in `#announcements`: "N new templates", up to 8 previews. |
| AutoMod | Discord's own AutoMod, configured by the bot: spam, mass mentions, suspicious links, slurs and adult content. |

The site's **+3 tokens** for *Connect Discord* (`lib/discord.ts`) stays as it is. There is no `/claim` command:
extra tokens come from events.

## Limits of running without a server

- **No welcome DM on join.** That needs Discord's Gateway, a permanent connection. The welcome panel and its
  "send to my DMs" button are the substitute.
- **Activity points are counted twice a day** from the last 100 messages of each community channel, not live.
  In a very busy channel some messages are missed.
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
| `lib/discord-bot/jobs.ts` | Points, rank roles, weekly challenge. |
| `lib/discord-bot/provision.ts` | Finds the channels and roles, creates the missing channels, posts the panels. |
| `lib/discord-bot/drops.ts` | New-template notice. |
| `lib/discord-bot/automod.ts` | The four AutoMod rules. |
| `lib/discord-bot/setup.ts` + `app/api/discord/setup/route.ts` | Setup actions (admin secret). |
| `app/api/discord/tick/route.ts` | Runs the notice and the jobs (admin secret). Called by the cron trigger. |
| `worker.ts` | OpenNext's worker plus the `scheduled` handler. `triggers.crons` is `0 3,15 * * *` (UTC). |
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

## Setup, in order

1. **Interactions Endpoint URL** (Developer Portal > General Information):
   `https://jompt.my.id/api/discord/interactions`. It only saves if the site answers Discord's signed PING.
2. **Secrets** into Cloudflare (table above).
3. **Invite the bot** (replace `APP_ID`):
   `https://discord.com/oauth2/authorize?client_id=APP_ID&scope=bot+applications.commands&permissions=268520560`
   (View Channels, Send Messages, Embed Links, Add Reactions, Read Message History, Manage Channels, Manage Roles,
   Manage Server).
4. **Server Settings > Roles:** drag the bot's role above Arlene (below Couch Guard), or it cannot give rank roles.
5. **Run the setup** (`$S` is the admin secret):
   ```sh
   setup() { curl -s -X POST https://jompt.my.id/api/discord/setup -H "Authorization: Bearer $S" -H 'content-type: application/json' -d "$1"; }
   setup '{"actions":["check","provision"],"dryRun":true}'   # what it would do, missing permissions
   setup '{"actions":["commands","provision","automod","panels"]}'
   ```
   Re-running is safe: commands are overwritten, only missing channels are created, panels are posted once
   (`"force": true` posts them again), AutoMod rules named `Jompt: ...` are updated in place. Nothing is deleted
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

Referral bonus, Instagram/Reel announcement sync, automatic GitHub issue creation (a prefilled link is used
instead), monthly "best showcase" badge.
