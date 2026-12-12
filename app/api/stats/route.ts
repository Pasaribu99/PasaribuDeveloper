import { NextResponse } from "next/server";
import { sheets } from "@/lib/sheets";
import { getAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await getAdmin())) return NextResponse.json({ error: "Tidak diizinkan" }, { status: 401 });
  try {
    const [leads, services] = await Promise.all([sheets.list("leads"), sheets.list("services")]);
    return NextResponse.json({
      total: leads.length, baru: leads.filter((l) => l.status === "BARU").length,
      deal: leads.filter((l) => l.status === "DEAL").length, layanan: services.filter((s) => s.active).length,
    });
  } catch (e) { return NextResponse.json({ error: (e as Error).message }, { status: 502 }); }
}
