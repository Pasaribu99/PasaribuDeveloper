"use client";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const STATUS = ["BARU", "DIHUBUNGI", "DEAL", "BATAL"];
type Lead = { id: number; name: string; email: string; phone: string; company: string | null; segment: string; message: string; status: string; createdAt: string };
type Svc = { id: number; title: string; segment: string; description: string; features: string; price: string | null; active: boolean };
const j = (m: string, body?: unknown): RequestInit => ({ method: m, headers: { "Content-Type": "application/json" }, body: body ? JSON.stringify(body) : undefined });

export default function Admin() {
  const router = useRouter();
  const [tab, setTab] = useState<"leads" | "services">("leads");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [services, setServices] = useState<Svc[]>([]);
  const [stats, setStats] = useState({ total: 0, baru: 0, deal: 0, layanan: 0 });

  const load = useCallback(async () => {
    const [l, s, st] = await Promise.all([
      fetch("/api/leads").then((r) => r.json()), fetch("/api/services?all=1").then((r) => r.json()), fetch("/api/stats").then((r) => r.json()),
    ]);
    if (Array.isArray(l)) setLeads(l); if (Array.isArray(s)) setServices(s); if (st.total !== undefined) setStats(st);
  }, []);
  useEffect(() => { load(); }, [load]);

  async function logout() { await fetch("/api/auth/logout", j("POST")); window.location.assign("/admin/login"); }
  async function setStatus(id: number, status: string) { await fetch(`/api/leads/${id}`, j("PATCH", { status })); load(); }
  async function delLead(id: number) { if (confirm("Hapus permintaan ini?")) { await fetch(`/api/leads/${id}`, j("DELETE")); load(); } }
  async function toggle(s: Svc) { await fetch(`/api/services/${s.id}`, j("PATCH", { active: !s.active })); load(); }
  async function delSvc(id: number) { if (confirm("Hapus layanan ini?")) { await fetch(`/api/services/${id}`, j("DELETE")); load(); } }
  async function addSvc(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const f = e.currentTarget; const d = Object.fromEntries(new FormData(f));
    const res = await fetch("/api/services", j("POST", { ...d, price: d.price || undefined }));
    if (res.ok) { f.reset(); load(); } else alert("Data layanan belum lengkap");
  }

  return (
    <div className="adm">
      <div className="adm-top"><h1>Dashboard admin</h1><div><a className="mini" href="/">Lihat website</a> <button className="mini" onClick={logout}>Keluar</button></div></div>
      <div className="stats">
        <div className="stat"><b>{stats.total}</b><span>Total permintaan</span></div><div className="stat"><b>{stats.baru}</b><span>Belum dihubungi</span></div>
        <div className="stat"><b>{stats.deal}</b><span>Deal</span></div><div className="stat"><b>{stats.layanan}</b><span>Layanan aktif</span></div>
      </div>
      <div className="tabs">
        <button className={tab === "leads" ? "on" : ""} onClick={() => setTab("leads")}>Permintaan masuk</button>
        <button className={tab === "services" ? "on" : ""} onClick={() => setTab("services")}>Layanan</button>
      </div>

      {tab === "leads" && (
        <div className="scroll"><table className="tbl"><thead><tr><th>Tanggal</th><th>Kontak</th><th>Kebutuhan</th><th>Status</th><th /></tr></thead><tbody>
          {leads.length === 0 && <tr><td colSpan={5}>Belum ada permintaan. Bagikan link website Anda untuk mulai menerima konsultasi.</td></tr>}
          {leads.map((l) => (
            <tr key={l.id}>
              <td>{new Date(l.createdAt).toLocaleDateString("id-ID")}</td>
              <td><b>{l.name}</b><br />{l.company}<br /><a href={`https://wa.me/${l.phone.replace(/\D/g, "").replace(/^0/, "62")}`} target="_blank" rel="noreferrer">{l.phone}</a><br />{l.email}</td>
              <td><b>{l.segment}</b><br />{l.message}</td>
              <td><select value={l.status} onChange={(e) => setStatus(l.id, e.target.value)}>{STATUS.map((s) => <option key={s}>{s}</option>)}</select></td>
              <td><button className="mini del" onClick={() => delLead(l.id)}>Hapus</button></td>
            </tr>))}
        </tbody></table></div>
      )}

      {tab === "services" && (<>
        <form className="f" onSubmit={addSvc} style={{ marginBottom: 20 }}>
          <div className="two">
            <label>Nama layanan<input name="title" required /></label>
            <label>Segmen<select name="segment"><option>PERKANTORAN</option><option>UMKM</option><option>KEPEGAWAIAN</option></select></label>
          </div>
          <label>Deskripsi<input name="description" required /></label>
          <div className="two"><label>Fitur (satu per baris)<textarea name="features" rows={3} /></label><label>Harga<input name="price" placeholder="Mulai Rp 3 jt" /></label></div>
          <button className="btn btn-primary">Tambah layanan</button>
        </form>
        <div className="scroll"><table className="tbl"><thead><tr><th>Layanan</th><th>Segmen</th><th>Harga</th><th>Tampil</th><th /></tr></thead><tbody>
          {services.map((s) => (
            <tr key={s.id}><td><b>{s.title}</b><br />{s.description}</td><td>{s.segment}</td><td>{s.price}</td>
              <td><button className="mini" onClick={() => toggle(s)}>{s.active ? "Aktif" : "Nonaktif"}</button></td>
              <td><button className="mini del" onClick={() => delSvc(s.id)}>Hapus</button></td></tr>))}
        </tbody></table></div>
      </>)}
    </div>
  );
}
