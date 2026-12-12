"use client";
import { useState } from "react";

export default function ContactForm() {
  const [state, setState] = useState<{ type: "idle" | "loading" | "ok" | "err"; msg?: string }>({ type: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState({ type: "loading" });
    const res = await fetch("/api/leads", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    const json = await res.json().catch(() => ({}));
    if (res.ok) { form.reset(); setState({ type: "ok", msg: "Terima kasih! Kami akan menghubungi Anda dalam 1 hari kerja." }); }
    else {
      const first = json?.error && typeof json.error === "object" ? Object.values(json.error as Record<string, string[]>)[0]?.[0] : null;
      setState({ type: "err", msg: first ?? "Pesan belum terkirim. Periksa isian Anda lalu coba lagi." });
    }
  }

  return (
    <form className="f" onSubmit={onSubmit}>
      <div className="two">
        <label>Nama<input name="name" required autoComplete="name" /></label>
        <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      </div>
      <div className="two">
        <label>Nomor WhatsApp<input name="phone" type="tel" required autoComplete="tel" /></label>
        <label>Instansi / usaha<input name="company" autoComplete="organization" /></label>
      </div>
      <label>Jenis kebutuhan
        <select name="segment" defaultValue="UMKM">
          <option value="PERKANTORAN">Perkantoran</option><option value="UMKM">UMKM</option><option value="KEPEGAWAIAN">Kepegawaian</option>
        </select>
      </label>
      <label>Kebutuhan Anda<textarea name="message" rows={4} required minLength={10} placeholder="Contoh: kami butuh website toko dengan pesanan via WhatsApp" /></label>
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn btn-primary" disabled={state.type === "loading"}>{state.type === "loading" ? "Mengirim..." : "Kirim permintaan konsultasi"}</button>
      {state.msg && <p className={`msg ${state.type === "ok" ? "ok" : "err"}`} role="status">{state.msg}</p>}
    </form>
  );
}
