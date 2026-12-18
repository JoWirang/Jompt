import { NextResponse } from "next/server";
import { prdEnabled } from "@/lib/prd/config";
import { getDocument } from "@/lib/prd/accounts";
import { currentUser } from "@/lib/session";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!prdEnabled()) return new NextResponse("Not found", { status: 404 });
  const user = await currentUser();
  if (!user) return new NextResponse("Please sign in.", { status: 401 });
  const { id } = await params;
  const doc = await getDocument(user.id, id);
  if (!doc) return new NextResponse("Not found", { status: 404 });
  const file = doc.title.replace(/[^\w\- ]+/g, "").trim().replace(/\s+/g, "-").toLowerCase() || "prd";
  return new NextResponse(doc.markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": `attachment; filename="${file}.md"`,
    },
  });
}
