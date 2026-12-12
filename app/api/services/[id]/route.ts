import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { z } from "zod";
import { sheets } from "@/lib/sheets";
import { getAdmin } from "@/lib/auth";

const schema = z.object({
  title: z.string().min(3), segment: z.enum(["PERKANTORAN", "UMKM", "KEPEGAWAIAN"]),
  description: z.string().min(5), features: z.string(), price: z.string(), active: z.boolean(),
}).partial();

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  if (!(await getAdmin())) return NextResponse.json({ error: "Tidak diizinkan" }, { status: 401 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  try {
    const row = await sheets.update("services", Number(params.id), parsed.data);
    revalidateTag("public");
    return NextResponse.json(row);
  } catch (e) { return NextResponse.json({ error: (e as Error).message }, { status: 502 }); }
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  if (!(await getAdmin())) return NextResponse.json({ error: "Tidak diizinkan" }, { status: 401 });
  try {
    await sheets.remove("services", Number(params.id));
    revalidateTag("public");
    return NextResponse.json({ ok: true });
  } catch (e) { return NextResponse.json({ error: (e as Error).message }, { status: 502 }); }
}
