import "server-only";
import { auth, authConfigured } from "@/auth";

export interface SessionUser {
  id: string;
  email: string | null;
  name: string | null;
}

export async function currentUser(): Promise<SessionUser | null> {
  if (!authConfigured()) return null;
  const s = await auth();
  if (!s?.user?.id) return null;
  return { id: s.user.id, email: s.user.email ?? null, name: s.user.name ?? null };
}
