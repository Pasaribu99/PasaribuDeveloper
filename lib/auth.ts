import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const secret = () => new TextEncoder().encode(process.env.JWT_SECRET ?? "dev-secret-ganti-di-produksi-32chars");
export const COOKIE = "admin_token";

export async function signToken(payload: { email: string }) {
  return new SignJWT(payload).setProtectedHeader({ alg: "HS256" }).setExpirationTime("7d").sign(secret());
}
export async function verifyToken(token?: string) {
  if (!token) return null;
  try { return (await jwtVerify(token, secret())).payload as { email: string }; }
  catch { return null; }
}
export async function getAdmin() {
  return verifyToken(cookies().get(COOKIE)?.value);
}
