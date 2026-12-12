import { NextResponse } from "next/server";
import { z } from "zod";
import { sheets } from "@/lib/sheets";
import { getAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

const schema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter"),
  email: z.string().email("Email tidak valid"),
  phone: z.string().min(8, "Nomor telepon tidak valid"),
  company: z.string().optional().default(""),
  segment: z.enum(["PERKANTORAN", "UMKM", "KEPEGAWAIAN"]),
  message: z.string().min(10, "Ceritakan kebutuhan Anda minimal 10 karakter"),
  website: z.string().optional(), // honeypot anti-spam
});

// Publik: kirim permintaan konsultasi
export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten().fieldErrors }, { status: 400 });
  const { website, ...data } = parsed.data;
  if (website) return NextResponse.json({ ok: true }); // bot: pura-pura sukses
  try {
    const lead = await sheets.create("leads", data);
    return NextResponse.json({ ok: true, id: lead.id }, { status: 201 });
  } catch { return NextResponse.json({ error: { server: ["Server sedang sibuk, coba lagi sebentar."] } }, { status: 502 }); }
}

// Admin: daftar permintaan (terbaru dulu), ?status=BARU opsional
export async function GET(req: Request) {
  if (!(await getAdmin())) return NextResponse.json({ error: "Tidak diizinkan" }, { status: 401 });
  try {
    const status = new URL(req.url).searchParams.get("status");
    const rows = (await sheets.list("leads")).filter((l) => !status || l.status === status);
    return NextResponse.json(rows.sort((a, b) => b.id - a.id));
  } catch (e) { return NextResponse.json({ error: (e as Error).message }, { status: 502 }); }
}
