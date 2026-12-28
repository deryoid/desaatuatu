package seeders

import (
	"context"
	"time"

	"go.laravel.com/model"

	"app/models"
)

func seedTransparencyAndEconomy(ctx context.Context) error {
	apbdes := models.ApbdesYear{
		Year:              2025,
		TotalIncome:       2347514023,
		TotalExpense:      2347514023,
		PbbTarget:         105816772,
		PbbRealizationPct: 75.0,
		Notes:             ptr("Data APBDes resmi sesuai Laporan Tingkat Perkembangan Desa Atu-Atu Tahun 2025 (1.731 Wajib Pajak PBB)."),
	}
	if err := model.Create(ctx, &apbdes); err != nil {
		return err
	}

	apbdesItems := []models.ApbdesItem{
		{ApbdesYearID: apbdes.ID, Type: "pendapatan", Category: "Dana Transfer", Name: "Alokasi Dana Desa (ADD)", BudgetAmount: 1048427416, RealizedAmount: 1048427416, SortOrder: 1},
		{ApbdesYearID: apbdes.ID, Type: "pendapatan", Category: "Dana Transfer", Name: "Bantuan Pemerintah Pusat (Dana Desa)", BudgetAmount: 904073000, RealizedAmount: 904073000, SortOrder: 2},
		{ApbdesYearID: apbdes.ID, Type: "pendapatan", Category: "Lain-lain", Name: "Sumber Pendapatan Lain yang Sah dan Tidak Mengikat", BudgetAmount: 169995088, RealizedAmount: 169995088, SortOrder: 3},
		{ApbdesYearID: apbdes.ID, Type: "pendapatan", Category: "Dana Transfer", Name: "APBD Kabupaten Tanah Laut", BudgetAmount: 106418519, RealizedAmount: 106418519, SortOrder: 4},
		{ApbdesYearID: apbdes.ID, Type: "pendapatan", Category: "Bantuan", Name: "Bantuan Pemerintah Kabupaten Tanah Laut", BudgetAmount: 100000000, RealizedAmount: 100000000, SortOrder: 5},
		{ApbdesYearID: apbdes.ID, Type: "pendapatan", Category: "Bantuan", Name: "Bantuan Pemerintah Provinsi Kalimantan Selatan", BudgetAmount: 18600000, RealizedAmount: 18600000, SortOrder: 6},

		{ApbdesYearID: apbdes.ID, Type: "belanja", Category: "Belanja Publik", Name: "Belanja Pembangunan, Pembinaan & Pemberdayaan Masyarakat", BudgetAmount: 1701499303, RealizedAmount: 1580000000, SortOrder: 1},
		{ApbdesYearID: apbdes.ID, Type: "belanja", Category: "Belanja Aparatur", Name: "Belanja Aparatur & Operasional Pemerintah Desa", BudgetAmount: 646014720, RealizedAmount: 620000000, SortOrder: 2},
	}
	for i := range apbdesItems {
		if err := model.Create(ctx, &apbdesItems[i]); err != nil {
			return err
		}
	}

	projects := []models.DevelopmentProject{
		{Title: "Pemeliharaan Jalan Aspal & Drainase Desa", Location: "RT 003 / RW 001 Jl. Kolonel Soepirman", Year: 2025, BudgetAmount: 420000000, FundingSource: "Dana Desa (DD)", ProgressPct: 100, Status: "selesai", Description: ptr("Peningkatan kualitas jalan aspal sepanjang 2,05 km dan saluran drainase lingkungan.")},
		{Title: "Pembangunan & Perawatan Saluran Irigasi Primer", Location: "Dusun I Area Pertanian", Year: 2025, BudgetAmount: 215000000, FundingSource: "ADD & Dana Desa", ProgressPct: 85, Status: "berjalan", Description: ptr("Normalisasi saluran irigasi primer 200 m dan sekunder 100 m untuk mendukung lahan tadah hujan.")},
		{Title: "Penguatan Layanan 5 Posyandu & Penanganan Gizi Balita", Location: "Dusun I & II Desa Atu-Atu", Year: 2025, BudgetAmount: 135000000, FundingSource: "Dana Desa (DD)", ProgressPct: 90, Status: "berjalan", Description: ptr("Pemberian makanan tambahan (PMT) bagi 192 balita dan dukungan operasional 25 kader Posyandu.")},
		{Title: "Digitalisasi Layanan Mandiri & Website Resmi Desa", Location: "Kantor Desa Atu-Atu", Year: 2025, BudgetAmount: 65000000, FundingSource: "ADD", ProgressPct: 100, Status: "selesai", Description: ptr("Implementasi portal informasi publik terpadu untuk transparansi dan layanan warga.")},
	}
	for i := range projects {
		if err := model.Create(ctx, &projects[i]); err != nil {
			return err
		}
	}

	legals := []models.LegalProduct{
		{Title: "Peraturan Desa tentang Anggaran Pendapatan dan Belanja Desa (APBDes) Tahun 2025", Number: "Perdes No. 01 Tahun 2025", Year: 2025, Type: "perdes", Summary: ptr("Penetapan APBDes Desa Atu-Atu Tahun Anggaran 2025 sebesar Rp 2.347.514.023,00.")},
		{Title: "Peraturan Desa tentang Rencana Kerja Pemerintah Desa (RKPDes) Tahun 2025", Number: "Perdes No. 02 Tahun 2025", Year: 2025, Type: "perdes", Summary: ptr("Dokumen perencanaan pembangunan tahunan hasil Musrenbangdes Desa Atu-Atu.")},
		{Title: "Keputusan Kepala Desa tentang Pembentukan Pengurus PKK, Karang Taruna, dan Kelompok Tani", Number: "SK Kades No. 14/2025", Year: 2025, Type: "sk_kades", Summary: ptr("Penetapan susunan kepengurusan lembaga kemasyarakatan Desa Atu-Atu.")},
	}
	for i := range legals {
		if err := model.Create(ctx, &legals[i]); err != nil {
			return err
		}
	}

	now := time.Now()
	articles := []models.Article{
		{
			Title:       "Pemerintah Desa Atu-Atu Rilis Portal Digital Terintegrasi untuk Transparansi & Layanan Warga",
			Slug:        "pemdes-atu-atu-rilis-portal-digital-terintegrasi",
			Category:    "berita-desa",
			Excerpt:     "Desa Atu-Atu Kecamatan Pelaihari meluncurkan portal web resmi yang menghubungkan data statistik kependudukan, APBDes 2025, dan layanan surat mandiri secara langsung.",
			Content:     "Pemerintah Desa Atu-Atu di bawah kepemimpinan Kepala Desa Muhammad Rabbani Assegaf terus mendorong transformasi digital pelayanan publik. Melalui portal resmi desa yang terhubung langsung dengan basis data kependudukan dan profil desa 2025, warga kini dapat memantau realisasi APBDes sebesar Rp 2,34 miliar, mengecek penerima bantuan sosial, hingga mengajukan permohonan surat secara daring.",
			AuthorName:  "Kasi Pemerintahan (Khairunnisa)",
			Views:       245,
			IsFeatured:  true,
			PublishedAt: &now,
		},
		{
			Title:       "5 Posyandu Desa Atu-Atu Catat Zero Gizi Buruk pada Tahun 2025",
			Slug:        "posyandu-desa-atu-atu-catat-zero-gizi-buruk-2025",
			Category:    "berita-perempuan",
			Excerpt:     "Berkat kolaborasi 25 kader Posyandu aktif, Bidan Desa, dan PKK, dari 192 balita di Desa Atu-Atu tercatat nol kasus gizi buruk.",
			Content:     "Kegiatan rutin di 5 unit Posyandu Desa Atu-Atu berhasil menjaga cakupan imunisasi bayi serta pemantauan kesehatan 34 ibu hamil dengan 100% pemeriksaan di fasilitas kesehatan resmi.",
			AuthorName:  "Tim Penggerak PKK",
			Views:       162,
			IsFeatured:  true,
			PublishedAt: &now,
		},
		{
			Title:       "Karang Taruna & Kelompok Tani Dorong Potensi Peternakan dan Perkebunan Lokal",
			Slug:        "karang-taruna-kelompok-tani-dorong-potensi-ekonomi",
			Category:    "berita-pemuda",
			Excerpt:     "Sinergi pemuda Karang Taruna (19 pengurus) dan 6 Kelompok Tani dalam memasarkan hasil ayam broiler, sapi, serta komoditas durian dan pisang.",
			Content:     "Dengan populasi 4.000 ekor ayam broiler, 70 ekor sapi, serta kebun durian dan pisang produktif, pemuda Desa Atu-Atu mulai memanfaatkan Lapak Desa digital untuk memperluas pasar hingga tingkat Kabupaten Tanah Laut.",
			AuthorName:  "Karang Taruna Atu-Atu",
			Views:       118,
			IsFeatured:  false,
			PublishedAt: &now,
		},
		{
			Title:       "Musrenbangdes Atu-Atu Tetapkan Prioritas Infrastruktur & Penguatan BUMDes",
			Slug:        "musrenbangdes-atu-atu-tetapkan-prioritas-2025",
			Category:    "berita-daerah",
			Excerpt:     "Musyawarah Perencanaan Pembangunan Desa dihadiri 50% keterwakilan warga, perangkat desa, dan BPD untuk menyusun RKPDes.",
			Content:     "Forum Musrenbangdes menghasilkan kesepakatan pemeliharaan jalan aspal, normalisasi saluran irigasi, serta dukungan permodalan bagi BUMDes Desa Atu-Atu di Jl. Kolonel Soepirman RT 007 RW 002.",
			AuthorName:  "Admin Desa Atu-Atu",
			Views:       95,
			IsFeatured:  false,
			PublishedAt: &now,
		},
	}
	for i := range articles {
		if err := model.Create(ctx, &articles[i]); err != nil {
			return err
		}
	}

	galleries := []models.Gallery{
		{Title: "Musrenbangdes & Penetapan APBDes 2025", Slug: "musrenbangdes-2025", Category: "pemerintahan", Description: ptr("Kegiatan musyawarah perencanaan pembangunan bersama BPD dan tokoh masyarakat Desa Atu-Atu."), EventDate: ptr("2025-09-15"), ImageCount: 8},
		{Title: "Pelayanan Posyandu Balita & Ibu Hamil", Slug: "posyandu-balita-2025", Category: "kesehatan", Description: ptr("Pemeriksaan rutin dan pemberian makanan tambahan oleh 25 kader Posyandu Desa Atu-Atu."), EventDate: ptr("2025-10-10"), ImageCount: 12},
		{Title: "Gotong Royong Kebersihan & Siskamling 10 RT", Slug: "gotong-royong-siskamling", Category: "kemasyarakatan", Description: ptr("Aksi bersih lingkungan dan ronda malam bersama Satgas Linmas dan warga."), EventDate: ptr("2025-11-05"), ImageCount: 6},
	}
	for i := range galleries {
		if err := model.Create(ctx, &galleries[i]); err != nil {
			return err
		}
	}

	products := []models.LapakProduct{
		{Name: "Air Minum Kemasan & Isi Ulang BUMDes Atu-Atu", Slug: "air-minum-bumdes-atu-atu", Category: "umkm", SellerName: "BUMDes Desa Atu-Atu", SellerPhone: "6281250001001", Price: 6000, Unit: "galon", Description: ptr("Layanan air minum isi ulang higienis produksi unit usaha warga dan BUMDes RT 007 RW 002."), IsBumdes: true, IsActive: true},
		{Name: "Ayam Broiler Segar Peternak Lokal", Slug: "ayam-broiler-segar-atu-atu", Category: "peternakan", SellerName: "Kelompok Ternak Atu-Atu", SellerPhone: "6281250001002", Price: 38000, Unit: "kg", Description: ptr("Ayam potong segar langsung dari peternakan warga Desa Atu-Atu."), IsBumdes: false, IsActive: true},
		{Name: "Pisang Kepok & Durian Lokal Atu-Atu", Slug: "pisang-durian-lokal-atu-atu", Category: "pertanian", SellerName: "Kelompok Tani Karya Mandiri", SellerPhone: "6281250001003", Price: 25000, Unit: "sisir", Description: ptr("Hasil kebun warga Desa Atu-Atu yang segar dan berkualitas."), IsBumdes: false, IsActive: true},
		{Name: "Jasa Penyewaan Peralatan Pesta & Tenda", Slug: "jasa-sewa-alat-pesta-atu-atu", Category: "jasa", SellerName: "Pasarjasa Warga Atu-Atu", SellerPhone: "6281250001004", Price: 350000, Unit: "paket", Description: ptr("Layanan sewa tenda, kursi, dan perlengkapan acara hajatan di wilayah Pelaihari."), IsBumdes: false, IsActive: true},
	}
	for i := range products {
		if err := model.Create(ctx, &products[i]); err != nil {
			return err
		}
	}

	bansos := []models.SocialAssistanceRecipient{
		{ProgramName: "BLT-DD", RecipientName: "Ahmad Gazali", MaskedNIK: "630106******0012", DusunRT: "Dusun I / RT 002", Year: 2025, Status: "Tersalurkan", Amount: 300000},
		{ProgramName: "BLT-DD", RecipientName: "Siti Rahmah", MaskedNIK: "630106******0045", DusunRT: "Dusun I / RT 004", Year: 2025, Status: "Tersalurkan", Amount: 300000},
		{ProgramName: "BLT-DD", RecipientName: "Budi Santoso", MaskedNIK: "630106******0089", DusunRT: "Dusun II / RT 007", Year: 2025, Status: "Tersalurkan", Amount: 300000},
		{ProgramName: "PKH", RecipientName: "Norhayati", MaskedNIK: "630106******0103", DusunRT: "Dusun II / RT 009", Year: 2025, Status: "Aktif", Amount: 500000},
	}
	for i := range bansos {
		if err := model.Create(ctx, &bansos[i]); err != nil {
			return err
		}
	}

	faqs := []models.ChatbotFaq{
		{Keywords: "surat,domisili,layanan,mandiri,pengajuan", Question: "Bagaimana cara mengurus surat keterangan secara online?", Answer: "Silakan buka menu Inovasi -> Layanan Mandiri Warga, pilih jenis surat (Domisili, Usaha, SKTM, dll), isi data diri dan keperluan, lalu simpan kode tiket untuk melacak status verifikasi dari perangkat desa.", Category: "layanan", SortOrder: 1},
		{Keywords: "apbdes,anggaran,dana,transparansi", Question: "Berapa total APBDes Desa Atu-Atu tahun 2025?", Answer: "Total APBDes Desa Atu-Atu Tahun 2025 adalah Rp 2.347.514.023,00 yang bersumber dari ADD (Rp 1,04 M), Dana Desa (Rp 904 Jt), APBD/Bantuan Kabupaten & Provinsi, serta sumber sah lainnya.", Category: "transparansi", SortOrder: 2},
		{Keywords: "penduduk,jumlah,kk,demografi,statistik", Question: "Berapa jumlah penduduk Desa Atu-Atu?", Answer: "Berdasarkan Profil Desa 2025, jumlah penduduk Desa Atu-Atu adalah 3.549 jiwa (1.788 laki-laki dan 1.761 perempuan) dengan total 1.047 Kepala Keluarga.", Category: "statistik", SortOrder: 3},
		{Keywords: "lapor,pengaduan,keluhan,aspirasi", Question: "Bagaimana cara menyampaikan pengaduan atau aspirasi?", Answer: "Gunakan menu Ruang Lapor / Pengaduan, isi kategori laporan beserta lokasi dan uraiannya. Anda akan mendapatkan kode tiket pelacakan.", Category: "pengaduan", SortOrder: 4},
		{Keywords: "alamat,kantor,jam,buka,lokasi", Question: "Di mana alamat Kantor Desa Atu-Atu?", Answer: "Kantor Desa Atu-Atu beralamat di Jl. Kolonel Soepirman RT 003 RW 001, Kecamatan Pelaihari, Kabupaten Tanah Laut, Kalimantan Selatan (Koordinat: -3.79586, 114.79292).", Category: "profil", SortOrder: 5},
	}
	for i := range faqs {
		if err := model.Create(ctx, &faqs[i]); err != nil {
			return err
		}
	}

	return nil
}
