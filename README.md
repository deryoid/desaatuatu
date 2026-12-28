# Website Resmi Pemerintah Desa Atu-Atu

Portal informasi publik, transparansi anggaran, statistik kependudukan, ekonomi warga, dan layanan mandiri digital untuk **Desa Atu-Atu, Kecamatan Pelaihari, Kabupaten Tanah Laut, Provinsi Kalimantan Selatan** (Kode Wilayah Kemendagri: `6301060014`).

## Arsitektur & Teknologi

- **Backend:** [Laravel for Go](https://laravel.com/go/docs) (`go.laravel.com`)
- **Database:** PostgreSQL 16 (30 tabel relasional: identitas desa, menu dinamis, halaman PPID, profil & aparatur, kelembagaan, statistik kependudukan & kesehatan, APBDes, pembangunan, produk hukum, bansos, berita, galeri, lapak UMKM, layanan surat, pengaduan, & FAQ chatbot)
- **Frontend:** Inertia.js + React + TypeScript + Tailwind CSS (Vite Plus)
- **Sumber Data:** Data riil dari `PROFIL DESA ATU-ATU.pdf` (Tahun 2025)

## Persyaratan

- Go `1.24+` (teruji di Go `1.26.4`)
- PostgreSQL `16+`
- Node.js & npm (`vp` / Vite Plus)
- Opsional: Laravel CLI (`laravel`)

## Instalasi & Konfigurasi PostgreSQL

1. **Buat database PostgreSQL lokal:**

```bash
createdb desaatuatu
```

2. **Konfigurasi `.env`:**

Pastikan koneksi database di `.env` mengarah ke PostgreSQL `desaatuatu`:

```env
APP_NAME="Desa Atu-Atu"
APP_URL=http://localhost:8000
DATABASE_URL=postgres://<username>@127.0.0.1:5432/desaatuatu?sslmode=disable
```

3. **Install dependensi frontend & build aset:**

```bash
npm install
npm run build
```

4. **Jalankan migrasi dan seeder data Desa Atu-Atu (2025):**

```bash
go run . migrate
go run . db:seed --seeder=database
```

*(Jika `laravel` CLI terpasang, dapat juga menjalankan `laravel migrate` dan `laravel db:seed --seeder=database`.)*

## Menjalankan Aplikasi

```bash
go run . serve
```

Aplikasi akan berjalan di `http://localhost:8000`.

Untuk pengembangan frontend dengan hot-reload:

```bash
npm run dev
```

## Akun Admin Default

Masuk melalui `http://localhost:8000/login` untuk mengakses Panel Admin (`/admin`):

- **Email:** `admin@desaatuatu.desa.id`
- **Password:** `password`

> **Catatan Keamanan:** Segera ubah password akun admin sebelum digunakan di lingkungan produksi.

## Pengujian & Kualitas Kode

```bash
# Backend Go
gofmt -w .
go vet ./...
go test -v ./...

# Frontend TypeScript & React
npm run check
npm run types:check
npm run build
```

## Modul & Route Utama

- **Beranda:** `/`
- **Profil & Kelembagaan:** `/wilayah`, `/peta`, `/pemerintah`, `/lembaga`, `/idm-sdgs`, `/ppid`, `/halaman/{slug}`
- **Statistik & Kesehatan:** `/statistik`, `/kesehatan`
- **Transparansi & Regulasi:** `/apbdes`, `/pembangunan`, `/regulasi`, `/bansos`
- **Berita & Galeri:** `/artikel`, `/artikel/{slug}`, `/galeri`
- **Ekonomi & Potensi:** `/lapak`, `/bumdes`, `/potensi`
- **Layanan Warga & Inovasi:** `/layanan-mandiri`, `/pengaduan`, `/chatbot`, `/cuaca`
- **Panel Admin (Auth):** `/login`, `/admin`
