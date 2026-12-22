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
`/event`, `/stats`, `/reel`. They work in any server channel the member can write in, not in DMs. Searches and token balances are answered privately. Replies follow the member's Discord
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

The site's **+3 tokens** for *Connect Discord* (`lib/discord.ts`) needs server membership, a Discord account at
least 7 days old and the Kitten role. There is no `/claim` command: extra tokens come from events.

The bot talks like the house cat. Card colour and signature are in `lib/discord-bot/look.ts`, the search and
guide wording in `text.ts`, and the other messages next to their code.

## Limits of running without a server

- **The welcome DM can take up to 10 minutes.** Being told of a join at once needs Discord's Gateway, a permanent
  connection; the bot asks for the member list instead. Members with closed DMs get none (the welcome panel says
  the same things).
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
| `lib/discord-bot/jobs.ts` | Points, rank roles, referrals, weekly challenge, monthly badge. |
| `lib/discord-bot/welcome.ts` + `app/api/discord/welcome/route.ts` | Welcome DM. |
| `lib/discord-bot/staff.ts`, `audit.ts` | `/stats`, `/reel`, the action log. |
| `lib/discord-bot/provision.ts` | Finds the channels and roles, creates the missing channels, posts the panels. |
| `lib/discord-bot/drops.ts` | New-template notice. |
| `lib/discord-bot/automod.ts` | The four AutoMod rules. |
| `lib/discord-bot/setup.ts` + `app/api/discord/setup/route.ts` | Setup actions (admin secret). |
| `app/api/discord/tick/route.ts` | Runs the notice and the jobs (admin secret). Called by the cron triggers. |
| `worker.ts` | OpenNext's worker plus the `scheduled` handler. UTC crons: `0 3,15` (notice, points, ranks, referrals), `20 3,15` (weekly, monthly), `*/10` (welcome DM). |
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
