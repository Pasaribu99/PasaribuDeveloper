"use client";
import { useState } from "react";

export default function Login() {
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr(""); setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST", headers: { "Content-Type": "application/json" }, credentials: "same-origin",
        body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) { window.location.assign("/admin"); return; } // pindah halaman penuh agar cookie login terbaca
      setErr(json.error ?? `Gagal masuk (kode ${res.status})`);
    } catch { setErr("Tidak bisa terhubung ke server. Periksa koneksi Anda."); }
    setLoading(false);
  }

  return (
    <div className="login">
      <img src="/logo.png" alt="Pasaribu Developer" style={{ width: "100%", mixBlendMode: "multiply", marginBottom: 8 }} />
      <h1 style={{ marginBottom: 16, fontSize: 28 }}>Masuk admin</h1>
      <form className="f" onSubmit={onSubmit}>
        <label>Email<input name="email" type="email" required autoComplete="username" /></label>
        <label>Password<input name="password" type="password" required autoComplete="current-password" /></label>
        <button className="btn btn-primary" disabled={loading}>{loading ? "Memproses..." : "Masuk"}</button>
        {err && <p className="msg err" role="alert">{err}</p>}
      </form>
    </div>
  );
}
