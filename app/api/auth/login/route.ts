import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { timingSafeEqual } from "crypto";
import { z } from "zod";
import { COOKIE, signToken } from "@/lib/auth";

const schema = z.object({ email: z.string().email(), password: z.string().min(1) });
const same = (a: string, b: string) => { const x = Buffer.from(a), y = Buffer.from(b); return x.length === y.length && timingSafeEqual(x, y); };

export async function POST(req: Request) {
  const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) return NextResponse.json({ error: "ADMIN_EMAIL / ADMIN_PASSWORD belum diisi di environment" }, { status: 500 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Email atau password tidak valid" }, { status: 400 });
  if (!same(parsed.data.email.toLowerCase(), ADMIN_EMAIL.toLowerCase()) || !same(parsed.data.password, ADMIN_PASSWORD))
    return NextResponse.json({ error: "Email atau password salah" }, { status: 401 });
  cookies().set(COOKIE, await signToken({ email: ADMIN_EMAIL }), {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 60 * 24 * 7,
  });
  return NextResponse.json({ ok: true });
}
