package seeders

import (
	"context"

	"go.laravel.com/model"

	"app/models"
)

func seedCore(ctx context.Context) error {
	settings := []models.VillageSetting{
		{Key: "village_name", Value: "Desa Atu-Atu", GroupName: "identity", Label: "Nama Desa"},
		{Key: "village_code", Value: "6301060014", GroupName: "identity", Label: "Kode Wilayah Kemendagri"},
		{Key: "district_name", Value: "Kecamatan Pelaihari", GroupName: "identity", Label: "Kecamatan"},
		{Key: "regency_name", Value: "Kabupaten Tanah Laut", GroupName: "identity", Label: "Kabupaten"},
		{Key: "province_name", Value: "Kalimantan Selatan", GroupName: "identity", Label: "Provinsi"},
		{Key: "head_name", Value: "Muhammad Rabbani Assegaf", GroupName: "identity", Label: "Kepala Desa"},
		{Key: "office_address", Value: "Jl. Kolonel Soepirman RT 003 RW 001, Desa Atu-Atu, Kec. Pelaihari, Kab. Tanah Laut", GroupName: "contact", Label: "Alamat Kantor"},
		{Key: "latitude", Value: "-3.7958638747448963", GroupName: "geo", Label: "Latitude"},
		{Key: "longitude", Value: "114.7929226284864", GroupName: "geo", Label: "Longitude"},
		{Key: "instagram", Value: "https://instagram.com/pemdesatuatu", GroupName: "social", Label: "Instagram (@pemdesatuatu)"},
		{Key: "facebook", Value: "https://facebook.com/desaatuatu", GroupName: "social", Label: "Facebook"},
		{Key: "tiktok", Value: "https://tiktok.com/@desa.atuatu", GroupName: "social", Label: "TikTok (@desa.atuatu)"},
		{Key: "tagline", Value: "Maju, Transparan, Berdaya Saing — Bumi Tuntung Pandang", GroupName: "hero", Label: "Tagline Desa"},
		{Key: "hero_description", Value: "Portal resmi Pemerintah Desa Atu-Atu, Kecamatan Pelaihari, Kabupaten Tanah Laut. Pusat informasi publik, transparansi APBDes, statistik kependudukan, ekonomi warga, dan layanan mandiri berbasis digital.", GroupName: "hero", Label: "Deskripsi Hero"},
		{Key: "population_total", Value: "3549", GroupName: "summary", Label: "Total Penduduk"},
		{Key: "household_total", Value: "1047", GroupName: "summary", Label: "Total Kepala Keluarga"},
		{Key: "area_total_ha", Value: "136.50", GroupName: "summary", Label: "Luas Wilayah (Ha)"},
	}
	for i := range settings {
		if err := model.Create(ctx, &settings[i]); err != nil {
			return err
		}
	}

	topMenus := []models.Menu{
		{Title: "Beranda", URL: "/", GroupName: "navbar", SortOrder: 1, IsActive: true},
		{Title: "Profil", URL: "/profil", GroupName: "navbar", SortOrder: 2, IsActive: true},
		{Title: "Statistik", URL: "/statistik", GroupName: "navbar", SortOrder: 3, IsActive: true},
		{Title: "Inovasi", URL: "/inovasi", GroupName: "navbar", SortOrder: 4, IsActive: true},
		{Title: "Ekonomi", URL: "/ekonomi", GroupName: "navbar", SortOrder: 5, IsActive: true},
		{Title: "Transparansi", URL: "/transparansi", GroupName: "navbar", SortOrder: 6, IsActive: true},
		{Title: "Lainnya", URL: "/ppid", GroupName: "navbar", SortOrder: 7, IsActive: true},
	}
	for i := range topMenus {
		if err := model.Create(ctx, &topMenus[i]); err != nil {
			return err
		}
	}

	subMenus := []struct {
		parentIdx int
		title     string
		url       string
		external  bool
	}{
		{1, "Visi & Misi Desa", "/halaman/visi-dan-misi", false},
		{1, "Sejarah Desa Atu-Atu", "/halaman/sejarah-desa", false},
		{1, "Wilayah Administratif", "/wilayah", false},
		{1, "Peta Desa Interaktif", "/peta", false},
		{1, "Pemerintah Desa & SOTK", "/pemerintah", false},
		{1, "IDM & SDGs Desa", "/idm-sdgs", false},
		{1, "Galeri Kegiatan", "/galeri", false},

		{2, "Pendidikan dalam KK", "/statistik?tab=pendidikan_kk", false},
		{2, "Pekerjaan Penduduk", "/statistik?tab=pekerjaan", false},
		{2, "Calon Pemilih", "/statistik?tab=calon_pemilih", false},
		{2, "Agama", "/statistik?tab=agama", false},
		{2, "Etnis / Suku", "/statistik?tab=etnis", false},
		{2, "Rentang Umur", "/statistik?tab=rentang_umur", false},
		{2, "Jenis Kelamin", "/statistik?tab=jenis_kelamin", false},
		{2, "Kesejahteraan & Tenaga Kerja", "/statistik?tab=tenaga_kerja", false},
		{2, "Data Kesehatan & Posyandu", "/kesehatan", false},

		{3, "Layanan Mandiri Warga", "/layanan-mandiri", false},
		{3, "Ruang Lapor & Pengaduan", "/pengaduan", false},
		{3, "Asisten Informasi (Chatbot)", "/chatbot", false},
		{3, "Cuaca & Lingkungan Pelaihari", "/cuaca", false},

		{4, "Lapak Desa & UMKM", "/lapak", false},
		{4, "Pasarjasa Warga", "/lapak?kategori=jasa", false},
		{4, "Profil BUMDes Atu-Atu", "/bumdes", false},
		{4, "Potensi Pertanian & Peternakan", "/potensi", false},

		{5, "Pembangunan & Kegiatan", "/pembangunan", false},
		{5, "Realisasi APBDes 2025", "/apbdes", false},
		{5, "Daftar Penerima BLT-DD", "/bansos", false},

		{6, "Berita Desa & Mimbar Warga", "/artikel", false},
		{6, "Lembaga Desa (BPD, PKK, Karang Taruna)", "/lembaga", false},
		{6, "PPID Desa Atu-Atu", "/ppid", false},
		{6, "Produk Hukum Desa", "/regulasi", false},
		{6, "Perempuan & Pemuda", "/artikel?kategori=berita-perempuan", false},
		{6, "Pemkab Tanah Laut", "https://tanahlautkab.go.id", true},
		{6, "Pemprov Kalimantan Selatan", "https://kalselprov.go.id", true},
		{6, "Kementerian Desa PDTT", "https://www.kemendesa.go.id", true},
	}

	for idx, sm := range subMenus {
		pid := topMenus[sm.parentIdx].ID
		m := models.Menu{
			ParentID:   &pid,
			Title:      sm.title,
			URL:        sm.url,
			GroupName:  "navbar",
			SortOrder:  idx + 1,
			IsActive:   true,
			IsExternal: sm.external,
		}
		if err := model.Create(ctx, &m); err != nil {
			return err
		}
	}

	pages := []models.Page{
		{
			Title:       "Visi dan Misi Desa Atu-Atu",
			Slug:        "visi-dan-misi",
			Category:    "profil",
			Summary:     ptr("Arah pembangunan Pemerintah Desa Atu-Atu Kecamatan Pelaihari Kabupaten Tanah Laut menuju desa yang mandiri, transparan, dan sejahtera."),
			Content:     "VISI:\nMewujudkan Desa Atu-Atu yang Maju, Transparan, Mandiri, dan Sejahtera berlandaskan nilai keagamaan dan kegotongroyongan di Bumi Tuntung Pandang.\n\nMISI:\n1. Meningkatkan tata kelola pemerintahan desa yang bersih, transparan, dan akuntabel berbasis layanan digital.\n2. Memperkuat kualitas sumber daya manusia melalui layanan pendidikan (TK & SD), kesehatan (5 Posyandu aktif), dan pemberdayaan perempuan serta pemuda.\n3. Mengembangkan potensi ekonomi lokal di sektor peternakan (sapi, ayam broiler, walet), pertanian, UMKM, dan penguatan BUMDes Desa Atu-Atu.\n4. Menjaga ketertiban, keamanan lingkungan bersama Satgas Linmas, Pos Kamling, Babinsa, dan Babinkamtibmas.",
			IsPublished: true,
			SortOrder:   1,
		},
		{
			Title:       "Sejarah Desa Atu-Atu",
			Slug:        "sejarah-desa",
			Category:    "profil",
			Summary:     ptr("Profil historis dan perkembangan Desa Atu-Atu sebagai bagian dari Kecamatan Pelaihari, Kabupaten Tanah Laut, Kalimantan Selatan."),
			Content:     "Desa Atu-Atu merupakan salah satu desa strategis yang terletak di Kecamatan Pelaihari, Kabupaten Tanah Laut, Provinsi Kalimantan Selatan, dengan jarak sekitar 1 km dari ibu kota kecamatan dan kabupaten serta 50 km dari ibu kota provinsi.\n\nDengan luas wilayah 136,50 Ha yang terdiri atas pemukiman (90 Ha), tegalan/ladang (25 Ha), pekarangan (12 Ha), sawah tadah hujan (6 Ha), tanah rawa (2 Ha), dan fasilitas umum (1,50 Ha), Desa Atu-Atu dihuni oleh 3.549 jiwa dari 1.047 Kepala Keluarga yang hidup rukun dalam keberagaman etnis Banjar, Jawa, Batak, Sunda, Dayak, Bugis, dan lainnya.",
			IsPublished: true,
			SortOrder:   2,
		},
		{
			Title:       "Selayang Pandang PPID Desa Atu-Atu",
			Slug:        "profil-ppid",
			Category:    "ppid",
			Summary:     ptr("Pejabat Pengelola Informasi dan Dokumentasi (PPID) Desa Atu-Atu menjamin hak masyarakat atas informasi publik yang transparan."),
			Content:     "PPID Desa Atu-Atu dibentuk untuk melaksanakan keterbukaan informasi publik sesuai amanat Undang-Undang Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik di lingkungan Pemerintah Desa Atu-Atu, Kecamatan Pelaihari.",
			IsPublished: true,
			SortOrder:   1,
		},
		{
			Title:       "Visi, Misi, Tujuan dan Motto PPID Desa",
			Slug:        "visi-misi-ppid",
			Category:    "ppid",
			Summary:     ptr("Komitmen layanan informasi publik yang cepat, tepat, dan sederhana bagi seluruh warga Desa Atu-Atu."),
			Content:     "Motto PPID Desa Atu-Atu: Cepat, Tepat, Transparan, dan Akuntabel.\nTujuan: Memberikan kemudahan akses dokumen perencanaan (RPJMDes, RKPDes), APBDes, Produk Hukum Desa, serta data pembangunan bagi masyarakat.",
			IsPublished: true,
			SortOrder:   2,
		},
		{
			Title:       "Maklumat Layanan Informasi Publik",
			Slug:        "maklumat-ppid",
			Category:    "ppid",
			Summary:     ptr("Pernyataan kesanggupan Pemerintah Desa Atu-Atu dalam menyelenggarakan pelayanan informasi publik sesuai standar."),
			Content:     "Dengan ini kami Pemerintah Desa Atu-Atu menyatakan sanggup menyelenggarakan pelayanan informasi publik sesuai standar pelayanan yang telah ditetapkan dan siap menerima sanksi apabila tidak menepati janji layanan.",
			IsPublished: true,
			SortOrder:   3,
		},
		{
			Title:       "Cara Mendapatkan Informasi Publik",
			Slug:        "cara-mendapatkan-informasi",
			Category:    "ppid",
			Summary:     ptr("Prosedur permohonan informasi publik secara langsung di Kantor Desa maupun melalui portal Layanan Mandiri."),
			Content:     "1. Pemohon mengajukan permohonan secara tertulis melalui Kantor Desa Atu-Atu atau form online Layanan Mandiri.\n2. Petugas PPID mencatat permohonan dan memberikan tanda bukti penerimaan.\n3. Jawaban diberikan paling lambat 10 hari kerja sejak permohonan diterima.",
			IsPublished: true,
			SortOrder:   4,
		},
		{
			Title:       "Pengajuan Keberatan Informasi Publik",
			Slug:        "pengajuan-keberatan-informasi",
			Category:    "ppid",
			Summary:     ptr("Mekanisme penyampaian keberatan apabila permohonan informasi tidak terpenuhi."),
			Content:     "Pemohon informasi berhak mengajukan keberatan secara tertulis kepada Atasan PPID (Kepala Desa Atu-Atu) melalui menu Ruang Lapor atau langsung di Sekretariat Desa dalam jangka waktu 30 hari kerja.",
			IsPublished: true,
			SortOrder:   5,
		},
		{
			Title:       "Informasi Berkala",
			Slug:        "informasi-berkala",
			Category:    "ppid",
			Summary:     ptr("Daftar informasi yang wajib disediakan dan diumumkan secara berkala oleh Pemerintah Desa Atu-Atu."),
			Content:     "Meliputi Profil Desa Atu-Atu (Prodeskel 2025), Laporan Realisasi APBDes 2025 (Rp 2.347.514.023), RKPDes, RPJMDes, dan Laporan Penyelenggaraan Pemerintahan Desa (LPPD).",
			IsPublished: true,
			SortOrder:   6,
		},
		{
			Title:       "Informasi Serta Merta",
			Slug:        "informasi-serta-merta",
			Category:    "ppid",
			Summary:     ptr("Informasi yang berkaitan dengan hajat hidup orang banyak dan ketertiban umum yang diumumkan segera."),
			Content:     "Meliputi peringatan dini cuaca, informasi wabah/kesehatan masyarakat (Posyandu & Puskesmas Pelaihari), serta pengumuman darurat desa.",
			IsPublished: true,
			SortOrder:   7,
		},
		{
			Title:       "Informasi Setiap Saat",
			Slug:        "informasi-setiap-saat",
			Category:    "ppid",
			Summary:     ptr("Daftar informasi publik yang tersedia setiap saat di Sekretariat PPID Desa Atu-Atu."),
			Content:     "Meliputi Daftar Peraturan Desa (Perdes), Keputusan Kepala Desa, Data Statistik Kependudukan, Data Lembaga Kemasyarakatan, dan Daftar Inventaris Aset Desa.",
			IsPublished: true,
			SortOrder:   8,
		},
		{
			Title:       "Informasi yang Dikecualikan",
			Slug:        "informasi-dikecualikan",
			Category:    "ppid",
			Summary:     ptr("Informasi yang tidak dapat dibuka untuk publik sesuai ketentuan perlindungan data pribadi."),
			Content:     "Meliputi data pribadi kependudukan lengkap (NIK utuh, nomor KK), riwayat medis perorangan, serta dokumen yang dapat mengganggu proses penegakan hukum.",
			IsPublished: true,
			SortOrder:   9,
		},
	}

	for i := range pages {
		if err := model.Create(ctx, &pages[i]); err != nil {
			return err
		}
	}

	return nil
}
