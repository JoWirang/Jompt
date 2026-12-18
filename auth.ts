import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

// Google sign-in with stateless (cookie) sessions; no auth tables needed.
// Env: AUTH_SECRET, AUTH_GOOGLE_ID, AUTH_GOOGLE_SECRET.
export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [Google],
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  trustHost: true,
  callbacks: {
    session({ session, token }) {
      if (token.sub && session.user) session.user.id = `google:${token.sub}`;
      return session;
    },
  },
});

export function authConfigured(): boolean {
  return Boolean(process.env.AUTH_SECRET && process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET);
}
