# Pasaribu Develepor - Website Jasa Pembuatan Website

Next.js 14 + Google Sheets (lewat Google Apps Script) sebagai database. Admin login memakai JWT.

## 1. Siapkan Google Sheets
1. Buat Spreadsheet baru di Google Sheets.
2. Menu **Extensions > Apps Script**, hapus isi `Code.gs`, lalu paste isi `google-apps-script/Code.gs`.
3. Ubah `API_KEY` di baris atas menjadi teks rahasia yang panjang.
4. Pilih fungsi **setup** di dropdown, klik **Run**, lalu setujui izin akses. Tiga sheet (Layanan, StudiKasus, Permintaan) terbuat beserta data contoh.
5. **Deploy > New deployment > Web app**. Execute as: **Me**. Who has access: **Anyone**. Salin URL yang berakhiran `/exec`.
   Setiap kali Anda mengubah Code.gs, lakukan **Deploy > Manage deployments > Edit > New version**.

## 2. Jalankan lokal
```bash
npm install
cp .env.example .env   # isi SHEETS_URL, SHEETS_KEY (= API_KEY di Code.gs), ADMIN_EMAIL, ADMIN_PASSWORD, JWT_SECRET
npm run dev            # http://localhost:3000  |  admin: /admin
```

## 3. Deploy ke GitHub + Vercel
1. Push ke GitHub (`.env` sudah di-ignore).
2. Import repo di Vercel, isi Environment Variables yang sama dengan `.env`.
3. Deploy, lalu buka `/admin`.

## Menu
- `/` Beranda: Hero, Solusi (3 segmen), Studi Kasus, Cara Pemesanan, Form Konsultasi, tombol WhatsApp
- `/admin` Dashboard: statistik, permintaan masuk (ubah status/hapus), kelola layanan
- Studi kasus: edit langsung di sheet **StudiKasus**. Halaman memperbarui dirinya maksimal 60 detik kemudian.

## API
| Method | Endpoint | Akses |
|---|---|---|
| POST | /api/auth/login, /api/auth/logout | publik / admin |
| GET, POST | /api/services (`?all=1` untuk admin) | publik / admin |
| PATCH, DELETE | /api/services/:id | admin |
| POST | /api/leads | publik |
| GET | /api/leads?status=BARU | admin |
| PATCH, DELETE | /api/leads/:id | admin |
| GET | /api/stats | admin |

## Catatan
- Jangan menambah atau menghapus kolom/judul kolom di sheet. Anda bebas mengedit isi barisnya.
- Kolom `id` jangan diubah.
- Akun admin disimpan di Environment Variables, bukan di spreadsheet.
