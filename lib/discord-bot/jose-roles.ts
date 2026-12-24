// The JoSe role (called Pembeli before JoSe became free), given and taken by itself. The JoSe account server
// (jose-akun.ts) knows who is connected and whose account is switched on; every 10 minutes it is asked "whose role is not as it should be?" and the answer is carried out:
//   - an empty answer ends the run: one call through the door, no Discord call, no database;
//   - each change is one Discord call; what worked is reported back with one call, so it does not come again;
//   - a member who left the server (Discord 10007) is reported done too, or the change would sit in the list for
//     ever and take the place of others;
//   - a 403 (role order or permission) is the same for everybody: the run stops and reports nothing;
//   - a 429 or a 5xx is not reported, so the next run tries again;
//   - whoever is given the JoSe role is given the role that opens the Jompt rooms (Kitten) too, because not everyone
//     pressed a verification button. If that one fails the change is not reported.
// People who got the role by hand are not touched: the account server only speaks about members who connected.
import "server-only";
import { DiscordApiError, discord, type BotConfig } from "./api";
import { isUserId, joseDoor, rolesOf, type BotDiscord, type RoleChange } from "./jose-akun";

const CALL_BUDGET = 40; // the Worker may make 50 calls per request: Discord calls and calls through the door
export const UNKNOWN_MEMBER = 10007;

export interface RoleRunResult {
  changes: number;
  given: number;
  taken: number;
  gone: number;
  retry: number;
  stopped: boolean;
  errorCount: number;
  errors: string[];
}

export async function roleSync(cfg: BotConfig, door: BotDiscord | null = joseDoor()): Promise<RoleRunResult> {
  const out: RoleRunResult = { changes: 0, given: 0, taken: 0, gone: 0, retry: 0, stopped: false, errorCount: 0, errors: [] };
  const fail = (what: string, err: unknown) => {
    out.errorCount++;
    if (out.errors.length < 5) out.errors.push(`${what}: ${err instanceof Error ? err.message : "failed"}`.slice(0, 200));
  };
  if (!door) {
    fail("door", new Error("the JOSE_AKUN binding is missing"));
    return out;
  }

  let list: RoleChange[];
  try {
    list = (await door.roleChanges()).changes ?? [];
  } catch (err) {
    fail("roleChanges", err);
    return out;
  }
  out.changes = list.length;
  if (!list.length) return out;
  let spent = 1;

  let role: string | null;
  let verified: string | null;
  try {
    ({ jose: role, verified } = await rolesOf(cfg));
    spent++;
  } catch (err) {
    fail("role lookup", err);
    return out;
  }
  if (!role) {
    fail("role", new Error("the role JoSe (or Pembeli) was not found"));
    return out;
  }

  if (!verified) fail("role", new Error("the role that opens the Jompt rooms was not found"));

  const done: RoleChange[] = [];
  for (const change of list) {
    if (!isUserId(change.user) || typeof change.role !== "boolean") continue;
    const calls = change.role && verified ? 2 : 1;
    if (spent + calls > CALL_BUDGET - 1) break; // keep one call for the report
    const path = `/guilds/${cfg.guildId}/members/${change.user}/roles/${role}`;
    try {
      await discord(change.role ? "PUT" : "DELETE", path, cfg.token);
      spent++;
      if (change.role && verified) {
        await discord("PUT", `/guilds/${cfg.guildId}/members/${change.user}/roles/${verified}`, cfg.token);
        spent++;
      }
      done.push({ user: change.user, role: change.role });
      if (change.role) out.given++;
      else out.taken++;
    } catch (err) {
      spent++;
      const status = err instanceof DiscordApiError ? err.status : 0;
      if (err instanceof DiscordApiError && err.code === UNKNOWN_MEMBER) {
        done.push({ user: change.user, role: change.role });
        out.gone++;
      } else if (status === 403) {
        out.stopped = true;
        fail("role order or permission", err);
        break;
      } else if (status === 429) {
        out.retry++;
        out.stopped = true;
        fail("rate limit", err);
        break;
      } else {
        out.retry++;
        fail("role call", err);
      }
    }
  }

  if (done.length) {
    try {
      await door.rolesDone(done);
    } catch (err) {
      fail("rolesDone", err);
    }
  }
  return out;
}
