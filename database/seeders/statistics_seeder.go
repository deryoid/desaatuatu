package seeders

import (
	"context"

	"go.laravel.com/model"

	"app/models"
)

func seedStatistics(ctx context.Context) error {
	popStats := []models.PopulationStatistic{
		// Jenis Kelamin
		{Category: "jenis_kelamin", Label: "Laki-laki", MaleCount: 1788, FemaleCount: 0, TotalCount: 1788, Year: 2025, SortOrder: 1},
		{Category: "jenis_kelamin", Label: "Perempuan", MaleCount: 0, FemaleCount: 1761, TotalCount: 1761, Year: 2025, SortOrder: 2},

		// Pendidikan dalam KK (dari Prodeskel Bagian II.C)
		{Category: "pendidikan_kk", Label: "Tamat SMA/Sederajat", MaleCount: 708, FemaleCount: 610, TotalCount: 1318, Year: 2025, SortOrder: 1},
		{Category: "pendidikan_kk", Label: "Tamat S-1/Sederajat", MaleCount: 223, FemaleCount: 263, TotalCount: 486, Year: 2025, SortOrder: 2},
		{Category: "pendidikan_kk", Label: "Tamat SD/Sederajat", MaleCount: 195, FemaleCount: 237, TotalCount: 432, Year: 2025, SortOrder: 3},
		{Category: "pendidikan_kk", Label: "Tamat SMP/Sederajat", MaleCount: 182, FemaleCount: 216, TotalCount: 398, Year: 2025, SortOrder: 4},
		{Category: "pendidikan_kk", Label: "Tidak Tamat SLTP (12-56 th)", MaleCount: 131, FemaleCount: 185, TotalCount: 316, Year: 2025, SortOrder: 5},
		{Category: "pendidikan_kk", Label: "Tidak Tamat SLTA (18-56 th)", MaleCount: 91, FemaleCount: 107, TotalCount: 198, Year: 2025, SortOrder: 6},
		{Category: "pendidikan_kk", Label: "Tamat D-3/Sederajat", MaleCount: 88, FemaleCount: 108, TotalCount: 196, Year: 2025, SortOrder: 7},
		{Category: "pendidikan_kk", Label: "Pernah SD Tidak Tamat", MaleCount: 52, FemaleCount: 91, TotalCount: 143, Year: 2025, SortOrder: 8},
		{Category: "pendidikan_kk", Label: "Tamat S-2/Sederajat", MaleCount: 17, FemaleCount: 10, TotalCount: 27, Year: 2025, SortOrder: 9},
		{Category: "pendidikan_kk", Label: "Tidak Pernah Sekolah (18-56 th)", MaleCount: 8, FemaleCount: 10, TotalCount: 18, Year: 2025, SortOrder: 10},
		{Category: "pendidikan_kk", Label: "Tamat S-3/Sederajat", MaleCount: 1, FemaleCount: 0, TotalCount: 1, Year: 2025, SortOrder: 11},

		// Pekerjaan Penduduk (dari Prodeskel Bagian II.D)
		{Category: "pekerjaan", Label: "Belum Bekerja", MaleCount: 262, FemaleCount: 234, TotalCount: 496, Year: 2025, SortOrder: 1},
		{Category: "pekerjaan", Label: "Ibu Rumah Tangga", MaleCount: 0, FemaleCount: 493, TotalCount: 493, Year: 2025, SortOrder: 2},
		{Category: "pekerjaan", Label: "Pegawai Negeri Sipil (PNS)", MaleCount: 204, FemaleCount: 229, TotalCount: 433, Year: 2025, SortOrder: 3},
		{Category: "pekerjaan", Label: "Karyawan Perusahaan Swasta", MaleCount: 289, FemaleCount: 92, TotalCount: 381, Year: 2025, SortOrder: 4},
		{Category: "pekerjaan", Label: "Pedagang Barang Kelontong", MaleCount: 60, FemaleCount: 51, TotalCount: 111, Year: 2025, SortOrder: 5},
		{Category: "pekerjaan", Label: "Guru Swasta", MaleCount: 19, FemaleCount: 39, TotalCount: 58, Year: 2025, SortOrder: 6},
		{Category: "pekerjaan", Label: "POLRI", MaleCount: 48, FemaleCount: 3, TotalCount: 51, Year: 2025, SortOrder: 7},
		{Category: "pekerjaan", Label: "Buruh Harian Lepas", MaleCount: 28, FemaleCount: 8, TotalCount: 36, Year: 2025, SortOrder: 8},
		{Category: "pekerjaan", Label: "Petani", MaleCount: 31, FemaleCount: 2, TotalCount: 33, Year: 2025, SortOrder: 9},
		{Category: "pekerjaan", Label: "Wiraswasta", MaleCount: 23, FemaleCount: 6, TotalCount: 29, Year: 2025, SortOrder: 10},
		{Category: "pekerjaan", Label: "TNI", MaleCount: 20, FemaleCount: 1, TotalCount: 21, Year: 2025, SortOrder: 11},
		{Category: "pekerjaan", Label: "Dokter Swasta", MaleCount: 1, FemaleCount: 1, TotalCount: 2, Year: 2025, SortOrder: 12},

		// Agama (Bagian II.E)
		{Category: "agama", Label: "Islam", MaleCount: 1762, FemaleCount: 1735, TotalCount: 3497, Year: 2025, SortOrder: 1},
		{Category: "agama", Label: "Kristen", MaleCount: 16, FemaleCount: 12, TotalCount: 28, Year: 2025, SortOrder: 2},
		{Category: "agama", Label: "Katholik", MaleCount: 8, FemaleCount: 12, TotalCount: 20, Year: 2025, SortOrder: 3},
		{Category: "agama", Label: "Hindu", MaleCount: 2, FemaleCount: 2, TotalCount: 4, Year: 2025, SortOrder: 4},

		// Etnis (Bagian II.G)
		{Category: "etnis", Label: "Banjar", MaleCount: 1108, FemaleCount: 1183, TotalCount: 2291, Year: 2025, SortOrder: 1},
		{Category: "etnis", Label: "Jawa", MaleCount: 637, FemaleCount: 525, TotalCount: 1162, Year: 2025, SortOrder: 2},
		{Category: "etnis", Label: "Batak", MaleCount: 11, FemaleCount: 12, TotalCount: 23, Year: 2025, SortOrder: 3},
		{Category: "etnis", Label: "Sunda", MaleCount: 10, FemaleCount: 10, TotalCount: 20, Year: 2025, SortOrder: 4},
		{Category: "etnis", Label: "Dayak", MaleCount: 3, FemaleCount: 9, TotalCount: 12, Year: 2025, SortOrder: 5},
		{Category: "etnis", Label: "Bugis", MaleCount: 4, FemaleCount: 7, TotalCount: 11, Year: 2025, SortOrder: 6},
		{Category: "etnis", Label: "Madura, Flores, Bima & Lainnya", MaleCount: 12, FemaleCount: 12, TotalCount: 24, Year: 2025, SortOrder: 7},

		// Rentang Umur (ringkasan kelompok usia dari Bagian II.B & II.I)
		{Category: "rentang_umur", Label: "0 - 6 Tahun (Balita & Anak)", MaleCount: 166, FemaleCount: 130, TotalCount: 296, Year: 2025, SortOrder: 1},
		{Category: "rentang_umur", Label: "7 - 18 Tahun (Usia Sekolah)", MaleCount: 390, FemaleCount: 345, TotalCount: 735, Year: 2025, SortOrder: 2},
		{Category: "rentang_umur", Label: "19 - 56 Tahun (Usia Produktif)", MaleCount: 997, FemaleCount: 1052, TotalCount: 2049, Year: 2025, SortOrder: 3},
		{Category: "rentang_umur", Label: "57 Tahun ke Atas (Lansia)", MaleCount: 235, FemaleCount: 234, TotalCount: 469, Year: 2025, SortOrder: 4},

		// Tenaga Kerja & Kesejahteraan
		{Category: "tenaga_kerja", Label: "Usia 18-56 Th Bekerja", MaleCount: 686, FemaleCount: 417, TotalCount: 1103, Year: 2025, SortOrder: 1},
		{Category: "tenaga_kerja", Label: "Usia 18-56 Th Belum/Tidak Bekerja", MaleCount: 225, FemaleCount: 611, TotalCount: 836, Year: 2025, SortOrder: 2},
		{Category: "tenaga_kerja", Label: "Masih Sekolah 7-18 Th", MaleCount: 390, FemaleCount: 345, TotalCount: 735, Year: 2025, SortOrder: 3},
		{Category: "tenaga_kerja", Label: "Usia 0-6 Th", MaleCount: 166, FemaleCount: 130, TotalCount: 296, Year: 2025, SortOrder: 4},
		{Category: "tenaga_kerja", Label: "Usia 56 Th ke Atas", MaleCount: 235, FemaleCount: 234, TotalCount: 469, Year: 2025, SortOrder: 5},

		// Calon Pemilih (estimasi usia >= 17 tahun dari tabel usia)
		{Category: "calon_pemilih", Label: "Pemilih Laki-laki (>= 17 Th)", MaleCount: 1232, FemaleCount: 0, TotalCount: 1232, Year: 2025, SortOrder: 1},
		{Category: "calon_pemilih", Label: "Pemilih Perempuan (>= 17 Th)", MaleCount: 0, FemaleCount: 1286, TotalCount: 1286, Year: 2025, SortOrder: 2},

		// Kewarganegaraan
		{Category: "kewarganegaraan", Label: "Warga Negara Indonesia (WNI)", MaleCount: 1788, FemaleCount: 1761, TotalCount: 3549, Year: 2025, SortOrder: 1},
	}

	for i := range popStats {
		if err := model.Create(ctx, &popStats[i]); err != nil {
			return err
		}
	}

	healthStats := []models.HealthStatistic{
		{Category: "stunting_balita", Label: "Jumlah Balita Terdata", ValueNumber: 192, Unit: "orang", Notes: ptr("Data Posyandu Desa Atu-Atu 2025"), Year: 2025, SortOrder: 1},
		{Category: "stunting_balita", Label: "Balita Gizi Baik", ValueNumber: 187, Unit: "orang", Notes: ptr("97,4% balita berstatus gizi baik"), Year: 2025, SortOrder: 2},
		{Category: "stunting_balita", Label: "Balita Gizi Kurang", ValueNumber: 5, Unit: "orang", Notes: ptr("Dalam pendampingan kader Posyandu & Bidan Desa"), Year: 2025, SortOrder: 3},
		{Category: "stunting_balita", Label: "Balita Gizi Buruk", ValueNumber: 0, Unit: "orang", Notes: ptr("Zero gizi buruk tahun 2025"), Year: 2025, SortOrder: 4},
		{Category: "ibu_hamil", Label: "Ibu Hamil Terperiksa", ValueNumber: 34, Unit: "orang", Notes: ptr("100% periksa di Posyandu & Puskesmas"), Year: 2025, SortOrder: 1},
		{Category: "ibu_hamil", Label: "Kematian Ibu Hamil / Nifas", ValueNumber: 0, Unit: "orang", Notes: ptr("Zero kematian ibu melahirkan"), Year: 2025, SortOrder: 2},
		{Category: "posyandu", Label: "Unit Posyandu Aktif", ValueNumber: 5, Unit: "unit", Notes: ptr("Didukung 25 kader Posyandu aktif"), Year: 2025, SortOrder: 1},
		{Category: "posyandu", Label: "Kader Posyandu Aktif", ValueNumber: 25, Unit: "orang", Notes: ptr("Rutin melaksanakan pelayanan bulanan"), Year: 2025, SortOrder: 2},
	}
	for i := range healthStats {
		if err := model.Create(ctx, &healthStats[i]); err != nil {
			return err
		}
	}

	facilities := []models.FacilityPotential{
		{Category: "ibadah", Name: "Masjid Desa Atu-Atu", Quantity: 1, Unit: "buah", Condition: "Baik", Latitude: fptr(-3.7959), Longitude: fptr(114.7929), Notes: ptr("Pusat kegiatan keagamaan utama")},
		{Category: "ibadah", Name: "Langgar / Surau / Mushola", Quantity: 8, Unit: "buah", Condition: "Baik", Notes: ptr("Tersebar di seluruh RT Desa Atu-Atu")},
		{Category: "olahraga", Name: "Lapangan Sepak Bola", Quantity: 1, Unit: "buah", Condition: "Baik", Latitude: fptr(-3.7965), Longitude: fptr(114.7935), Notes: ptr("Luas area fasilitas olahraga 0,50 Ha")},
		{Category: "olahraga", Name: "Lapangan Bola Voli", Quantity: 1, Unit: "buah", Condition: "Baik"},
		{Category: "pendidikan", Name: "Sekolah Dasar (SD) Negeri", Quantity: 1, Unit: "unit", Condition: "Terdaftar", OwnerCount: 35, ProductionValue: 360, Notes: ptr("35 Tenaga Pengajar, 360 Siswa")},
		{Category: "pendidikan", Name: "Taman Kanak-Kanak (TK)", Quantity: 1, Unit: "unit", Condition: "Terdaftar", OwnerCount: 6, ProductionValue: 54, Notes: ptr("6 Tenaga Pengajar, 54 Siswa")},
		{Category: "kesehatan", Name: "Posyandu & Apotik Desa", Quantity: 5, Unit: "unit", Condition: "Aktif", OwnerCount: 25, Notes: ptr("5 Posyandu, 1 Apotik, 2 Toko Obat, 2 Praktek Dokter, 1 Bidan Desa")},
		{Category: "air_bersih", Name: "Sumur Gali & Sumur Pompa", Quantity: 655, Unit: "unit", Condition: "Baik", OwnerCount: 649, Notes: ptr("649 Sumur Gali (649 KK) + 6 Sumur Pompa, kualitas air jernih tidak berbau")},
		{Category: "kebersihan", Name: "Tempat Pembuangan Sementara (TPS)", Quantity: 2, Unit: "lokasi", Condition: "Aktif", Notes: ptr("Pengelolaan sampah lingkungan/RT")},
		{Category: "pertanian", Name: "Budidaya Pisang", Quantity: 2, Unit: "Ha", Condition: "Produktif", ProductionValue: 2, Notes: ptr("Hasil panen rata-rata 2,00 Ton/Ha")},
		{Category: "pertanian", Name: "Budidaya Durian", Quantity: 1, Unit: "Ha", Condition: "Produktif", ProductionValue: 1, Notes: ptr("Hasil panen rata-rata 1,00 Ton/Ha")},
		{Category: "peternakan", Name: "Peternakan Ayam Broiler", Quantity: 4000, Unit: "ekor", Condition: "Produktif", OwnerCount: 4, Notes: ptr("Dikelola oleh 4 peternak lokal")},
		{Category: "peternakan", Name: "Peternakan Sapi", Quantity: 70, Unit: "ekor", Condition: "Produktif", OwnerCount: 35, Notes: ptr("Dimiliki oleh 35 keluarga peternak")},
		{Category: "peternakan", Name: "Budidaya Sarang Burung Walet", Quantity: 4, Unit: "gedung", Condition: "Produktif", ProductionValue: 40000000, Notes: ptr("Nilai produksi Rp 40.000.000/tahun")},
	}
	for i := range facilities {
		if err := model.Create(ctx, &facilities[i]); err != nil {
			return err
		}
	}

	return nil
}
