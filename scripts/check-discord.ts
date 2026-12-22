// Offline check of lib/discord.ts and the free/buy switches in lib/prd/config.ts, with a fake Discord.
// npm run discord:check
import { accountAgeDays, authorizeUrl, DiscordError, discordReady, exchangeCode, fetchUser, hasRole, inGuild, isSnowflake, newState, redirectUri, sameState } from "../lib/discord";
import { buyOpen, discordInvite, discordPromo, DISCORD_BONUS, PRD_FREE_TOKENS, specLive } from "../lib/prd/config";

let failed = 0;
function check(name: string, ok: boolean) {
  console.log(`${ok ? "ok  " : "FAIL"} ${name}`);
  if (!ok) failed++;
}
const env = process.env as Record<string, string | undefined>;

const GUILD = "111222333444555666";
type Handler = (url: URL, init: RequestInit) => Response;
let handler: Handler = () => new Response("{}", { status: 404 });
const calls: { url: string; init: RequestInit }[] = [];
globalThis.fetch = (async (input: RequestInfo | URL, init: RequestInit = {}) => {
  const url = String(input);
  calls.push({ url, init });
  return handler(new URL(url), init);
}) as typeof fetch;
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

async function main() {
  // --- defaults and switches
  check("3 free tokens by default", PRD_FREE_TOKENS === 3);
  check("Discord bonus is 3 by default", DISCORD_BONUS === 3);
  delete env.NEXT_PUBLIC_SPEC_LIVE;
  delete env.NEXT_PUBLIC_SPEC_BUY;
  check("nothing is on sale by default", !specLive() && !buyOpen());
  env.NEXT_PUBLIC_SPEC_LIVE = "1";
  check("generator open, still nothing on sale", specLive() && !buyOpen());
  env.NEXT_PUBLIC_SPEC_BUY = "1";
  check("SPEC_BUY=1 puts packs on sale", buyOpen());
  delete env.NEXT_PUBLIC_SPEC_LIVE;
  check("SPEC_BUY without SPEC_LIVE sells nothing", !buyOpen());
  delete env.NEXT_PUBLIC_SPEC_BUY;

  // --- invite link: only real Discord invites are accepted
  delete env.NEXT_PUBLIC_DISCORD_INVITE;
  check("no invite: no promo", discordInvite() === "" && discordPromo() === 0);
  env.NEXT_PUBLIC_DISCORD_INVITE = "https://discord.gg/abc-DEF_1";
  check("discord.gg invite accepted, promo = bonus", discordInvite() === "https://discord.gg/abc-DEF_1" && discordPromo() === DISCORD_BONUS);
  env.NEXT_PUBLIC_DISCORD_INVITE = "https://discord.com/invite/abc123";
  check("discord.com/invite accepted", discordInvite() !== "");
  env.NEXT_PUBLIC_DISCORD_INVITE = "https://evil.example/discord.gg/abc";
  check("other hosts refused", discordInvite() === "");
  env.NEXT_PUBLIC_DISCORD_INVITE = "javascript:alert(1)";
  check("non-https refused", discordInvite() === "");

  // --- readiness
  check("snowflakes", isSnowflake(GUILD) && !isSnowflake("12") && !isSnowflake("abc"));
  delete env.DISCORD_CLIENT_ID;
  delete env.DISCORD_CLIENT_SECRET;
  delete env.DISCORD_GUILD_ID;
  check("not ready without settings", !discordReady());
  env.DISCORD_CLIENT_ID = "999888777666555444";
  env.DISCORD_CLIENT_SECRET = "s3cret";
  check("not ready without the server id", !discordReady());
  env.DISCORD_GUILD_ID = "not-a-number";
  check("not ready with a bad server id", !discordReady());
  env.DISCORD_GUILD_ID = GUILD;
  check("ready with all three", discordReady());

  // --- state
  const a = newState();
  check("state is 32 hex chars and differs each time", /^[0-9a-f]{32}$/.test(a) && a !== newState());
  check("same state matches", sameState(a, a));
  check("different, empty or short state does not", !sameState(a, newState()) && !sameState(a, "") && !sameState(undefined, a) && !sameState("short", "short"));

  // --- authorize URL
  const u = new URL(authorizeUrl("st4te", redirectUri("https://jompt.my.id")));
  check("authorize URL: host and path", u.origin === "https://discord.com" && u.pathname === "/oauth2/authorize");
  check("authorize URL: client, scopes, state, redirect", u.searchParams.get("client_id") === "999888777666555444" && u.searchParams.get("scope") === "identify guilds" && u.searchParams.get("state") === "st4te" && u.searchParams.get("redirect_uri") === "https://jompt.my.id/api/discord/callback" && u.searchParams.get("response_type") === "code");
  env.DISCORD_REDIRECT_URI = "https://example.org/cb";
  check("DISCORD_REDIRECT_URI overrides", redirectUri("https://jompt.my.id") === "https://example.org/cb");
  delete env.DISCORD_REDIRECT_URI;

  // --- token exchange
  handler = (url, init) => {
    const f = new URLSearchParams(String(init.body));
    if (url.pathname !== "/api/v10/oauth2/token" || init.method !== "POST") return json({}, 404);
    if (f.get("code") === "good" && f.get("client_secret") === "s3cret" && f.get("grant_type") === "authorization_code") return json({ access_token: "T0K" });
    return json({ error: "invalid_grant" }, 400);
  };
  check("code exchanged for a token", (await exchangeCode("good", "https://jompt.my.id/api/discord/callback")) === "T0K");
  const sent = calls.at(-1)!;
  check("request is a form POST with a User-Agent", String((sent.init.headers as Record<string, string>)["Content-Type"]).includes("x-www-form-urlencoded") && /Jompt/.test((sent.init.headers as Record<string, string>)["User-Agent"]));
  check("a bad code throws DiscordError (no code in the message)", await exchangeCode("bad", "x").then(() => false, (e) => e instanceof DiscordError && !/bad/.test(e.message)));

  // --- user
  handler = (url) => (url.pathname === "/api/v10/users/@me" ? json({ id: "555100000000000001", username: "rifal", global_name: "Rifal J" }) : json({}, 404));
  const who = await fetchUser("T0K");
  check("user id and display name", who.id === "555100000000000001" && who.name === "Rifal J");
  handler = () => json({ id: "7", username: "x" });
  check("a user without a real id is refused", await fetchUser("T0K").then(() => false, (e) => e instanceof DiscordError));

  // --- membership, with paging
  const page = (n: number, from: number) => Array.from({ length: n }, (_, i) => ({ id: String(BigInt("300000000000000000") + BigInt(from + i)) }));
  handler = (url) => {
    const after = url.searchParams.get("after");
    if (!after) return json(page(200, 0)); // full page: there may be more
    if (after === "300000000000000199") return json([...page(5, 200), { id: GUILD }]); // our server is on page 2
    return json([]);
  };
  calls.length = 0;
  check("member on the second page is found", (await inGuild("T0K", GUILD)) === true);
  check("it asked for page 2 with after=<last id>", calls.length === 2 && calls[1].url.includes("after=300000000000000199"));
  handler = (url) => (url.searchParams.get("after") ? json(page(5, 200)) : json(page(200, 0)));
  check("not a member (list ends)", (await inGuild("T0K", GUILD)) === false);
  handler = () => json([{ id: "1" }, { id: GUILD }]);
  check("member on the first page", (await inGuild("T0K", GUILD)) === true);
  handler = () => json([]);
  check("empty list: not a member", (await inGuild("T0K", GUILD)) === false);
  handler = () => json({ message: "401" }, 401);
  check("Discord errors throw instead of saying 'not a member'", await inGuild("T0K", GUILD).then(() => false, (e) => e instanceof DiscordError));
  handler = () => json({ not: "a list" });
  check("a reply that is not a list throws", await inGuild("T0K", GUILD).then(() => false, (e) => e instanceof DiscordError));

  // --- account age and the Kitten role
  check("account age comes from the Discord id", accountAgeDays("175928847299117063", Date.UTC(2016, 4, 7)) > 6 && accountAgeDays("175928847299117063", Date.UTC(2016, 4, 7)) < 8);
  handler = () => json({ roles: ["1", "2"] });
  calls.length = 0;
  check("member with the role", (await hasRole("B0T", GUILD, "555100000000000001", "2")) === true && calls[0].url.endsWith(`/guilds/${GUILD}/members/555100000000000001`) && (calls[0].init.headers as Record<string, string>).Authorization === "Bot B0T");
  check("member without the role", (await hasRole("B0T", GUILD, "555100000000000001", "3")) === false);
  handler = () => json({ message: "403" }, 403);
  check("a failed member lookup throws instead of paying", await hasRole("B0T", GUILD, "555100000000000001", "2").then(() => false, (e) => e instanceof DiscordError && !/B0T/.test(e.message)));

  console.log(failed ? `\n${failed} check(s) failed` : "\ndiscord:check ok");
  process.exit(failed ? 1 : 0);
}
main();
