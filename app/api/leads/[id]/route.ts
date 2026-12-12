import { NextResponse } from "next/server";
import { z } from "zod";
import { sheets } from "@/lib/sheets";
import { getAdmin } from "@/lib/auth";

const schema = z.object({ status: z.enum(["BARU", "DIHUBUNGI", "DEAL", "BATAL"]) });

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  if (!(await getAdmin())) return NextResponse.json({ error: "Tidak diizinkan" }, { status: 401 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Status tidak valid" }, { status: 400 });
  try { return NextResponse.json(await sheets.update("leads", Number(params.id), parsed.data)); }
  catch (e) { return NextResponse.json({ error: (e as Error).message }, { status: 502 }); }
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  if (!(await getAdmin())) return NextResponse.json({ error: "Tidak diizinkan" }, { status: 401 });
  try { await sheets.remove("leads", Number(params.id)); return NextResponse.json({ ok: true }); }
  catch (e) { return NextResponse.json({ error: (e as Error).message }, { status: 502 }); }
}
