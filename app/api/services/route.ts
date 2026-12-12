import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { z } from "zod";
import { sheets } from "@/lib/sheets";
import { getAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

const schema = z.object({
  title: z.string().min(3), segment: z.enum(["PERKANTORAN", "UMKM", "KEPEGAWAIAN"]),
  description: z.string().min(5), features: z.string().default(""), price: z.string().default(""), active: z.boolean().default(true),
});

export async function GET(req: Request) {
  try {
    const all = new URL(req.url).searchParams.get("all") === "1" && !!(await getAdmin());
    const data = await sheets.list("services");
    return NextResponse.json(all ? data : data.filter((s) => s.active));
  } catch (e) { return NextResponse.json({ error: (e as Error).message }, { status: 502 }); }
}

export async function POST(req: Request) {
  if (!(await getAdmin())) return NextResponse.json({ error: "Tidak diizinkan" }, { status: 401 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  try {
    const created = await sheets.create("services", parsed.data);
    revalidateTag("public");
    return NextResponse.json(created, { status: 201 });
  } catch (e) { return NextResponse.json({ error: (e as Error).message }, { status: 502 }); }
}
