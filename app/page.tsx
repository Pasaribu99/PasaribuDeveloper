import { unstable_cache } from "next/cache";
import { sheets } from "@/lib/sheets";
import ContactForm from "./ContactForm";

export const revalidate = 60; // data dari Sheets di-cache 60 detik

const brand = process.env.NEXT_PUBLIC_BRAND ?? "Pasaribu Develepor";
const wa = process.env.NEXT_PUBLIC_WA ?? "6281234567890";
const SEGMENTS = [
  { key: "PERKANTORAN", title: "Perkantoran", desc: "Instansi, perusahaan, dan organisasi" },
  { key: "UMKM", title: "UMKM", desc: "Usaha kecil yang ingin jualan online" },
  { key: "KEPEGAWAIAN", title: "Kepegawaian", desc: "Absensi, cuti, dan data pegawai" },
];
const STEPS = [
  { t: "Pilih solusi", d: "Tentukan kebutuhan Anda: website profil, toko online, atau sistem pegawai." },
  { t: "Konsultasi gratis", d: "Kami pelajari alur kerja Anda dan kirim penawaran tertulis dalam 1 hari kerja." },
  { t: "Pengerjaan", d: "Anda melihat progres berkala dan bisa meminta revisi sebelum rilis." },
  { t: "Website online", d: "Sistem dipasang di domain Anda. Pendampingan dan perawatan gratis 1 bulan." },
];

const getData = unstable_cache(async () => {
  try {
    const [services, projects] = await Promise.all([sheets.list("services"), sheets.list("projects")]);
    return { services: services.filter((s) => s.active), projects };
  } catch { return { services: [], projects: [] }; }
}, ["public-data"], { revalidate: 60, tags: ["public"] });

export default async function Home() {
  const { services, projects } = await getData();

  return (
    <>
      <header className="nav">
        <div className="wrap">
          <a href="#" className="logo"><img src="/logo-icon.png" alt="" width={36} height={36} />{brand}</a>
          <nav>
            <a href="#solusi">Solusi</a><a href="#studi-kasus">Studi Kasus</a>
            <a href="#cara-pemesanan">Cara Pemesanan</a><a href="#kontak">Kontak</a>
          </nav>
          <a href="#kontak" className="btn btn-primary">Konsultasi Gratis</a>
        </div>
      </header>

      <section className="hero">
        <div className="wrap">
          <div>
            <h1>Website yang membuat kantor, toko, dan data pegawai Anda lebih rapi.</h1>
            <p>Kami membangun website dan sistem digital untuk perkantoran, UMKM, dan kepegawaian. Dari profil instansi sampai absensi online, semuanya siap dipakai.</p>
            <div className="cta">
              <a href="#kontak" className="btn btn-primary">Konsultasikan Kebutuhan Saya</a>
              <a href="#solusi" className="btn btn-ghost">Lihat Layanan</a>
            </div>
          </div>
          <div className="panel" aria-hidden="true">
            <div className="bar"><i /><i /><i /></div>
            <div className="row"><span>Surat masuk hari ini</span><strong>24 <span className="tag">Terdisposisi</span></strong></div>
            <div className="row"><span>Pesanan toko online</span><strong>Rp 4.820.000</strong></div>
            <div className="row"><span>Pegawai hadir</span><strong>112 / 120</strong></div>
            <div className="row"><span>Cuti menunggu persetujuan</span><strong>3 pengajuan</strong></div>
          </div>
        </div>
      </section>

      <section className="section" id="solusi">
        <div className="wrap">
          <h2>Tiga jenis kebutuhan, satu tim yang mengerjakan.</h2>
          <p className="lead">Pilih layanan sesuai jenis organisasi Anda. Semua bisa disesuaikan dengan alur kerja yang sudah berjalan.</p>
          <div className="cols">
            {SEGMENTS.map((s) => (
              <div className="col" key={s.key}>
                <h3>{s.title}</h3>
                <p className="seg">{s.desc}</p>
                {services.filter((x) => x.segment === s.key).map((x) => (
                  <article className="svc" key={x.id}>
                    <h4>{x.title}</h4>
                    <p>{x.description}</p>
                    <ul>{x.features.split("\n").filter(Boolean).map((f) => <li key={f}>{f}</li>)}</ul>
                    {x.price && <span className="price">{x.price}</span>}
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark" id="studi-kasus">
        <div className="wrap">
          <h2>Contoh hasil yang bisa Anda harapkan.</h2>
          <p className="lead">Ganti data contoh ini dengan proyek asli Anda lewat database.</p>
          <div className="cases">
            {projects.map((p) => (
              <article className="case" key={p.id}>
                <small>{p.client}</small><h3>{p.title}</h3><p>{p.summary}</p><strong>{p.result}</strong>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="cara-pemesanan">
        <div className="wrap">
          <h2>Empat langkah dari ide sampai online.</h2>
          <p className="lead">Prosesnya jelas dan Anda terlibat di setiap tahap.</p>
          <div className="steps">
            {STEPS.map((s) => <div className="step" key={s.t}><h3>{s.t}</h3><p>{s.d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section" id="kontak" style={{ background: "var(--mist)" }}>
        <div className="wrap contact">
          <div>
            <h2>Ceritakan kebutuhan Anda.</h2>
            <p className="lead">Isi formulir, kami hubungi Anda dalam 1 hari kerja. Konsultasi dan penawaran tidak dipungut biaya.</p>
          </div>
          <ContactForm />
        </div>
      </section>

      <footer>
        <div className="wrap">
          <span>© {new Date().getFullYear()} {brand}. Build · Innovate · Grow</span>
          <a href="/admin">Admin</a>
        </div>
      </footer>
      <a className="wa" href={`https://wa.me/${wa}?text=Halo%2C%20saya%20ingin%20konsultasi%20pembuatan%20website`} target="_blank" rel="noreferrer">Chat WhatsApp</a>
    </>
  );
}
