import { signOut } from "@/auth";
import { Tx } from "@/components/Lang";

export default function SignOutButton() {
  return (
    <form
      action={async () => {
        "use server";
        await signOut({ redirectTo: "/" });
      }}
    >
      <button className="min-h-11 px-1 text-sm text-neutral-500 underline-offset-2 hover:text-[#171717] hover:underline"><Tx k="a.signOut" /></button>
    </form>
  );
}
