# The Jompt Discord bot

A small bot for the Jompt Discord server. It runs inside the website's Cloudflare Worker: no VPS, no extra
service, no always-on process. Discord calls the site over HTTPS when somebody uses a command, and a Cloudflare cron
trigger wakes the site twice a day for the new-template notice.

| Feature | How it works |
| --- | --- |
| `/prompt` | Searches the catalog with the same engine as the cat helper (English and Indonesian, typos, short forms: `porto`, `resto`...). Replies with up to 5 templates: title, preview picture, style, link. Options: `query`, `type`, `style`, `private`. No words at all = 5 random live templates. The reply language follows the member's Discord language. |
| `/jompt` | A private card: what Jompt is, the `/prompt` command, and how to get free Spec tokens. |
| "Start here" panel | One message with buttons (free tokens, find prompts, short rules, send to my DMs). Each button answers privately. Posted once, by hand (see Setup). |
| New-template notice | After the twice-daily import, one message in the announcements channel: "N new templates", up to 8 previews, "...and M more". |
| AutoMod | Discord's own AutoMod, configured by the bot: spam, mass mentions, suspicious links, slurs and adult content. |

Free tokens: the site already pays **+3 tokens** to a member who presses *Connect Discord* on `/account`
(`lib/discord.ts`). The bot does not have its own claim command; more tokens will come from events.

## Why there is no automatic welcome DM

A DM "when someone joins" needs Discord's Gateway: a permanent WebSocket that reports a join. A Worker answers
requests; it does not hold a connection open all day, and Discord's HTTP interactions do not include member joins.
So the welcome is the **Start here** panel in the welcome channel: three buttons answer privately and one sends the same guide to
the member's DMs. If a real join DM is wanted later, it needs a small always-on process (a VPS or a Durable Object).
Discord's own *Onboarding* (Server Settings > Onboarding) is the no-code alternative.

## Files

| File | Job |
| --- | --- |
| `app/api/discord/interactions/route.ts` | The Interactions Endpoint URL. Checks the Ed25519 signature, then `handleInteraction`. |
| `lib/discord-bot/verify.ts` | Signature check (Web Crypto, 5 minute replay window), constant-time secret compare. |
| `lib/discord-bot/commands.ts` | Command definitions (`commandDefinitions`), `/prompt`, `/jompt`, the panel and its buttons. |
| `lib/discord-bot/text.ts` | Every sentence the bot says, Indonesian and English. Edit the wording here. |
| `lib/discord-bot/drops.ts` | New-template notice; table `discord_drops` (created automatically). |
| `lib/discord-bot/automod.ts` | The four AutoMod rules. |
| `lib/discord-bot/setup.ts` + `app/api/discord/setup/route.ts` | `check`, `commands`, `automod`, `panel` actions (admin secret). |
| `app/api/discord/drops/route.ts` | Runs the notice (admin secret). Called by the cron trigger. |
| `worker.ts` | The Worker entry: OpenNext's worker plus the `scheduled` handler. `wrangler.jsonc` `main` points here and `triggers.crons` is `0 3,15 * * *` (UTC, after the import 01:15/13:15 and screenshot 02:00/14:00 runs and their deploys). |
| `scripts/check-discord-bot.ts` | `npm run discord-bot:check`: about 70 offline checks with a fake Discord. |

## Settings (Cloudflare > Workers > jompt > Settings > Variables and Secrets)

Already there from the *Connect Discord* bonus: `DISCORD_CLIENT_ID` (the application id), `DISCORD_CLIENT_SECRET`, `DISCORD_GUILD_ID`.

| Secret | Where it comes from |
| --- | --- |
| `DISCORD_PUBLIC_KEY` | Developer Portal > the application > General Information > Public Key. Not secret, but needed to verify requests. |
| `DISCORD_BOT_TOKEN` | Developer Portal > Bot > Reset Token. Shown once. Paste it straight into Cloudflare. Never in chat, git or a file. |
| `DISCORD_ADMIN_SECRET` | Any random value of 24+ characters. The cron trigger and the setup route use it. |
| `DISCORD_DROPS_CHANNEL_ID` | Right-click the announcements channel > Copy Channel ID (Developer Mode on). Leave empty to keep notices off. |
| `DISCORD_MODLOG_CHANNEL_ID` | Optional: channel for AutoMod alerts. |
| `DISCORD_DROPS_LANG` | Optional: `en` for English notices (default Indonesian). |

Secrets apply at once; no redeploy. The cron trigger and the new code need one deploy (push to `main`).

## Setup, in order

1. **Interactions Endpoint URL.** Developer Portal > General Information > *Interactions Endpoint URL* =
   `https://jompt.my.id/api/discord/interactions`. Discord sends a signed PING when you save; it only saves if the site
   answers correctly, so a saved URL proves the key and the route work.
2. **Bot token** into Cloudflare as `DISCORD_BOT_TOKEN`, plus `DISCORD_PUBLIC_KEY` and `DISCORD_ADMIN_SECRET`.
3. **Put the bot in the server**, with this link (replace `APP_ID`; permissions are View Channel, Send Messages, Embed Links and
   Manage Server, the last one only so the bot can create the AutoMod rules; you can remove it afterwards):
   `https://discord.com/oauth2/authorize?client_id=APP_ID&scope=bot+applications.commands&permissions=19488`
   The bot's role must also be able to **send messages and embed links in the announcements channel** (and in the welcome channel for the panel).
4. **Check, then register the commands and the AutoMod rules** (`$S` is the admin secret):
   ```sh
   curl -s -X POST https://jompt.my.id/api/discord/setup -H "Authorization: Bearer $S" -H 'content-type: application/json' \
     -d '{"actions":["check"]}'
   curl -s -X POST https://jompt.my.id/api/discord/setup -H "Authorization: Bearer $S" -H 'content-type: application/json' \
     -d '{"actions":["commands","automod"]}'
   ```
   Add `"dryRun": true` to see what would be sent. Re-running is safe: commands are overwritten, AutoMod rules named `Jompt: ...` are updated in place,
   other rules are never touched.
5. **The Start here panel** is a public post, so it is only sent when a channel id is named:
   `-d '{"actions":["panel"],"channelId":"<welcome channel id>","lang":"id"}'`. Do it once.
6. **Set `DISCORD_DROPS_CHANNEL_ID`.** The first cron run after that only records the templates that already exist (no message). From then on,
   every template that is new is announced once. To see the first notice sooner, call `POST /api/discord/drops` with the admin secret.

## Safety notes

- The Interactions route refuses anything without a valid Ed25519 signature made in the last 5 minutes; the admin routes need the secret
  (constant-time compare) and are rate limited per IP.
- The bot token is only ever sent to `discord.com` in an `Authorization` header and is never logged or returned (`setup check` reports yes/no per setting).
- Anything a member types is shown back without markdown or mentions, and every reply has `allowed_mentions: none`.
- AutoMod never kicks or bans; it blocks the message and alerts the mod-log channel (if one is set). A timeout for mass mentions is possible
  (give the bot Moderate Members and set `timeoutSeconds` on that rule in `automod.ts`) but is off, so the bot needs no moderation power over people.
  Members with Manage Server or Administrator are never filtered by AutoMod. Bans, kicks and roles stay with people.
- Bot commands count against the same per-user limit as the site (`RL_IP`, 30 per minute per Discord user).

## Not built yet (phase 2 and later)

Weekly challenge, automatic roles, prompt-request queue, `/token`, GitHub bug-report sync, referrals, Instagram sync, and the token
events the owner plans. The `discord_drops` table and `lib/discord-bot/api.ts` are the building blocks for most of them.
