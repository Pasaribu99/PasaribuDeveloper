"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();
  const [err, setErr] = useState("");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const res = await fetch("/api/auth/login", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
    });
    if (res.ok) router.push("/admin"); else setErr((await res.json()).error ?? "Gagal masuk");
  }
  return (
    <div className="login">
      <img src="/logo.png" alt="Pasaribu Develepor" style={{ width: "100%", mixBlendMode: "multiply", marginBottom: 8 }} />
      <h1 style={{ marginBottom: 16, fontSize: 28 }}>Masuk admin</h1>
      <form className="f" onSubmit={onSubmit}>
        <label>Email<input name="email" type="email" required autoComplete="username" /></label>
        <label>Password<input name="password" type="password" required autoComplete="current-password" /></label>
        <button className="btn btn-primary">Masuk</button>
        {err && <p className="msg err" role="alert">{err}</p>}
      </form>
    </div>
  );
}
