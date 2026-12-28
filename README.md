# Sistem Rekap Absensi Karyawan

Aplikasi Web Rekap Absensi Karyawan berbasis **Google Apps Script + Google Sheets** dengan frontend terpisah (hosted di custom subdomain) dan integrasi **Admin Bot WhatsApp (GOWA Multidevice + ngrok)** serta **Sistem Cuti HRD**.


---

## Fitur Utama

1. **Dashboard Eksekutif HRD & Login Peran (`HRD` / `SPV`)**
   - Login khusus **Admin HRD** (akses penuh: Dashboard HRD, Monitoring, Rekap, Data Cuti, Master Karyawan) dan **Supervisor** (Form Input SPV & Paste Chat WA).
   - KPI harian: tingkat kehadiran (`%`), kepatuhan lapor divisi, cuti disetujui HRD, ketidakhadiran bulanan, grafik divisi, tren 7 hari, peringatan dini karyawan (`Alpha` / akumulasi tinggi), dan cetak PDF.
2. **Aturan Hari Kerja & Multi-Shift**
   - **Divisi `Security`**: **7 hari kerja** (Senin–Minggu) dengan **3 shift** (`Shift 1`, `Shift 2`, `Shift 3`).
   - **Divisi Lainnya**: **5 hari kerja** (Senin–Jumat; Sabtu & Minggu otomatis libur).
3. **Monitoring Harian, Rentang Tanggal & Rekap Bulanan**
   - Rekap harian, rentang tanggal custom (lengkap dengan preset cepat & export CSV), dan rekap bulanan.
   - Sheet otomatis di Google Sheets: `Karyawan`, `Log_Absensi`, `Rekap_Harian_Divisi`, `Rekap_Bulanan`, `Rekap_Per_Divisi`, `Rekap_Rentang`, dan `Data_Cuti`.
4. **Integrasi Sistem Cuti (Approval HRD)**
   - Menarik pengajuan cuti yang **disetujui HRD** (`Approved HRD`) dari spreadsheet Sistem Cuti eksternal.
   - Cross-check otomatis terhadap laporan harian SPV/WA dan skip akhir pekan untuk divisi 5 hari kerja.
5. **Admin Bot Grup WhatsApp (GOWA Multidevice + ngrok)**
   - Otomatis membaca laporan `Update Kehadiran Harian` dari grup WA dan menyimpan ke Google Sheets.
   - Perintah bot: `!format`, `!rekap`, `!rekap DD/MM/YYYY - DD/MM/YYYY`, `!rentang`, `!belum`, `!cuti`, `!bulanan`, `!hapus`, `!idgrup`, `!help`.

---

## Struktur Proyek

```text
rekap-absensi-webapp/
├── Code.gs                    # Backend Google Apps Script (Web API, Bot WA, Sync Cuti, Rumus)
├── Index.html                 # Versi all-in-one (jika dijalankan langsung dari Apps Script)
├── data_karyawan.csv          # Data master awal karyawan
├── appsscript.json            # Konfigurasi runtime & timezone Asia/Jakarta
├── frontend/                  # Frontend terpisah untuk GitHub Pages / custom domain
│   ├── index.html
│   └── config.js              # Konfigurasi API_URL (/exec Apps Script)
├── PANDUAN_INSTALL.md         # Panduan setup Google Sheets & Web App
├── PANDUAN_GOWA.md            # Panduan setup Bot WA GOWA + ngrok
├── PANDUAN_INTEGRASI_CUTI.md  # Panduan integrasi Spreadsheet Sistem Cuti
└── PANDUAN_DOMAIN.md          # Panduan deploy frontend ke subdomain sendiri
```

---

## Cara Deploy Singkat

### 1. Backend (Google Apps Script)
1. Buat Google Sheets baru → **Extensions → Apps Script**.
2. Paste `Code.gs`, tekan **Ctrl + S**, lalu jalankan fungsi `setupSpreadsheet()` 1x.
3. Atur menu **📋 Rekap Absensi** di Google Sheets:
   - **🔐 Konfigurasi Login HRD & SPV**
   - **🔗 Konfigurasi Integrasi Sistem Cuti**
   - **🤖 Konfigurasi Admin Bot WA**
4. **Deploy → New deployment → Web app** (`Execute as: Me`, `Who has access: Anyone`) → salin URL `/exec`.

### 2. Frontend (GitHub Pages + Custom Subdomain)
1. Isi `API_URL` di `frontend/config.js` dengan URL `/exec` dari Apps Script.
2. Upload `frontend/index.html` dan `frontend/config.js` ke root repository GitHub (Public).
3. Aktifkan **Settings → Pages** → arahkan **Custom domain** ke subdomain Anda dan buat record `CNAME` di DNS (Cloudflare: *DNS only* saat verifikasi).
