package seeders

import (
	"context"

	"go.laravel.com/model"

	"app/models"
)

func seedGovernance(ctx context.Context) error {
	profile := models.VillageProfile{
		Year:           2025,
		CodeKemendagri: "6301060014",
		AreaHa:         136.50,
		BoundariesJSON: `{"utara":"Desa Kunyit (Kec. Tambang Ulang)","selatan":"Sarang Halang (Kec. Panyipatan)","timur":"Desa Ketapang (Kec. Bajuin)","barat":"Kelurahan Angsau (Kec. Takisung)"}`,
		LandUseJSON:    `{"pemukiman":90.0,"tegal_ladang":25.0,"pekarangan":12.0,"sawah_tadah_hujan":6.0,"tanah_rawa":2.0,"fasilitas_umum":1.5}`,
		ClimateJSON:    `{"curah_hujan_mm":16,"bulan_hujan":6,"suhu_rata_c":30,"topografi":"Dataran Tinggi / Pegunungan"}`,
		OrbitasiJSON:   `{"jarak_kecamatan_km":1,"waktu_kecamatan_jam":0.05,"jarak_kabupaten_km":1,"waktu_kabupaten_jam":0.05,"jarak_provinsi_km":50,"waktu_provinsi_jam":1.0}`,
		IDMScore:       0.8124,
		IDMStatus:      "Mandiri",
		SDGsScore:      74.50,
	}
	if err := model.Create(ctx, &profile); err != nil {
		return err
	}

	officials := []models.VillageOfficial{
		{Name: "Muhammad Rabbani Assegaf", Position: "Kepala Desa", UnitType: "pemdes", PhotoURL: ptr("/images/aparatur/muhammad-rabbani-assegaf.png"), Education: ptr("SLTA"), SortOrder: 1, IsActive: true},
		{Name: "Muhamad Rifani", Position: "Sekretaris Desa", UnitType: "pemdes", PhotoURL: ptr("/images/aparatur/muhamad-rifani.png"), Education: ptr("S1"), SortOrder: 2, IsActive: true},
		{Name: "Khairunnisa", Position: "Kepala Seksi Pemerintahan", UnitType: "pemdes", PhotoURL: ptr("/images/aparatur/khairunnisa.png"), Education: ptr("SLTA"), SortOrder: 3, IsActive: true},
		{Name: "Muhamad Mahyupi", Position: "Kepala Seksi Pelayanan dan Kesejahteraan Desa", UnitType: "pemdes", PhotoURL: ptr("/images/aparatur/muhamad-mahyupi.png"), Education: ptr("SLTA"), SortOrder: 4, IsActive: true},
		{Name: "Noor Hamnah", Position: "Kaur Umum dan Perencanaan Desa", UnitType: "pemdes", PhotoURL: ptr("/images/aparatur/noor-hamnah.png"), Education: ptr("S1"), SortOrder: 5, IsActive: true},
		{Name: "Fauzi Rahman", Position: "Kaur Keuangan", UnitType: "pemdes", PhotoURL: ptr("/images/aparatur/fauzi-rahman.png"), Education: ptr("SLTA"), SortOrder: 6, IsActive: true},
		{Name: "Said Ishak Al-Ba'bud", Position: "Kepala Dusun I", UnitType: "pemdes", PhotoURL: ptr("/images/aparatur/said-ishak-al-babud.png"), Education: ptr("SLTA"), SortOrder: 7, IsActive: true},
		{Name: "Nur Afnis Novatia", Position: "Kepala Dusun II", UnitType: "pemdes", PhotoURL: ptr("/images/aparatur/nur-afnis-novatia.png"), Education: ptr("S1"), SortOrder: 8, IsActive: true},
		{Name: "Ahmad Alathas", Position: "Staff Kasi Pelayanan dan Kesejahteraan Desa", UnitType: "pemdes", PhotoURL: ptr("/images/aparatur/ahmad-alathas.png"), Education: ptr("SLTA"), SortOrder: 9, IsActive: true},
		{Name: "Sayyid Muhammad Rizqie Assegaf", Position: "Staff Kaur Umum dan Perencanaan Desa", UnitType: "pemdes", PhotoURL: ptr("/images/aparatur/sayyid-muhammad-rizqie-assegaf.png"), Education: ptr("S1"), SortOrder: 10, IsActive: true},
		{Name: "Riyan Yulandari", Position: "Staff BPD", UnitType: "pemdes", PhotoURL: ptr("/images/aparatur/riyan-yulandari.png"), Education: ptr("DIPLOMA"), SortOrder: 11, IsActive: true},

		{Name: "Ketua BPD Atu-Atu", Position: "Ketua BPD", UnitType: "bpd", Education: ptr("SLTA"), SortOrder: 1, IsActive: true},
		{Name: "Wakil Ketua BPD", Position: "Wakil Ketua BPD", UnitType: "bpd", Education: ptr("S1"), SortOrder: 2, IsActive: true},
		{Name: "Sekretaris BPD", Position: "Sekretaris BPD", UnitType: "bpd", Education: ptr("SLTA"), SortOrder: 3, IsActive: true},
		{Name: "Didi Hardiyani", Position: "Anggota BPD", UnitType: "bpd", Education: ptr("SLTA"), SortOrder: 4, IsActive: true},
		{Name: "Norhadi", Position: "Anggota BPD", UnitType: "bpd", Education: ptr("SLTA"), SortOrder: 5, IsActive: true},
		{Name: "Adriansyah", Position: "Anggota BPD", UnitType: "bpd", Education: ptr("SLTP"), SortOrder: 6, IsActive: true},
		{Name: "Hj. Syarifah Halimatus Sa'diah", Position: "Anggota BPD", UnitType: "bpd", Education: ptr("SLTP"), SortOrder: 7, IsActive: true},
	}
	for i := range officials {
		if err := model.Create(ctx, &officials[i]); err != nil {
			return err
		}
	}

	institutions := []models.Institution{
		{
			Name:        "Badan Permusyawaratan Desa (BPD)",
			Slug:        "bpd",
			ShortName:   "BPD",
			MemberCount: 7,
			UnitCount:   1,
			Address:     ptr("Kantor Desa Atu-Atu, Pelaihari"),
			LegalBasis:  ptr("Keputusan Bupati Tanah Laut"),
			Description: ptr("Lembaga legislasi dan pengawasan penyelenggaraan pemerintahan Desa Atu-Atu dengan 7 anggota aktif."),
			SortOrder:   1,
		},
		{
			Name:        "Pemberdayaan Kesejahteraan Keluarga (PKK)",
			Slug:        "pkk",
			ShortName:   "PKK",
			MemberCount: 20,
			UnitCount:   20,
			Address:     ptr("Jl. Kolonel Soepirman RT 003 RW 001 Desa Atu-Atu"),
			LegalBasis:  ptr("Keputusan Kepala Desa Atu-Atu"),
			Description: ptr("Gerakan pemberdayaan keluarga dengan 20 pengurus aktif dan 3 jenis ruang lingkup kegiatan pembinaan masyarakat."),
			SortOrder:   2,
		},
		{
			Name:        "Karang Taruna Desa Atu-Atu",
			Slug:        "karang-taruna",
			ShortName:   "Karang Taruna",
			MemberCount: 19,
			UnitCount:   1,
			Address:     ptr("Jl. Kolonel Soepirman RT 003 RW 001 Desa Atu-Atu"),
			LegalBasis:  ptr("Keputusan Kepala Desa Atu-Atu"),
			Description: ptr("Organisasi kepemudaan desa yang menghimpun 19 pengurus aktif dalam kegiatan sosial, olahraga, dan kepemudaan."),
			SortOrder:   3,
		},
		{
			Name:        "Kelompok Tani Desa Atu-Atu",
			Slug:        "kelompok-tani",
			ShortName:   "Kelompok Tani",
			MemberCount: 60,
			UnitCount:   6,
			Address:     ptr("Jl. Kolonel Soepirman RT 003 RW 001 Desa Atu-Atu"),
			LegalBasis:  ptr("Keputusan Kepala Desa Atu-Atu"),
			Description: ptr("Terdiri dari 6 kelompok tani aktif dengan total 60 pengurus yang mengelola komoditas pangan, buah-buahan, dan peternakan."),
			SortOrder:   4,
		},
		{
			Name:        "Badan Usaha Milik Desa (BUMDes)",
			Slug:        "bumdes",
			ShortName:   "BUMDes",
			MemberCount: 7,
			UnitCount:   1,
			Address:     ptr("Jl. Kolonel Soepirman RT 007 RW 002 Desa Atu-Atu"),
			LegalBasis:  ptr("Peraturan Desa dan Perda Kabupaten Tanah Laut"),
			Description: ptr("Motor penggerak ekonomi desa yang dikelola oleh 7 pengurus aktif untuk meningkatkan Pendapatan Asli Desa."),
			SortOrder:   5,
		},
		{
			Name:        "Satgas Perlindungan Masyarakat (Linmas)",
			Slug:        "linmas",
			ShortName:   "Linmas",
			MemberCount: 13,
			UnitCount:   6,
			Address:     ptr("6 Pos Kamling & 10 RT Desa Atu-Atu"),
			LegalBasis:  ptr("Mitra Koramil / TNI & Babinkamtibmas / POLRI"),
			Description: ptr("13 anggota Satgas Linmas yang bersinergi dengan Babinsa dan Babinkamtibmas menjaga keamanan lingkungan di 10 RT."),
			SortOrder:   6,
		},
	}
	for i := range institutions {
		if err := model.Create(ctx, &institutions[i]); err != nil {
			return err
		}
	}

	bpdMembers := []models.InstitutionMember{
		{InstitutionID: institutions[0].ID, Name: "Didi Hardiyani", Role: "Anggota BPD", Education: ptr("SLTA"), SortOrder: 1},
		{InstitutionID: institutions[0].ID, Name: "Norhadi", Role: "Anggota BPD", Education: ptr("SLTA"), SortOrder: 2},
		{InstitutionID: institutions[0].ID, Name: "Adriansyah", Role: "Anggota BPD", Education: ptr("SLTP"), SortOrder: 3},
		{InstitutionID: institutions[0].ID, Name: "Hj. Syarifah Halimatus Sa'diah", Role: "Anggota BPD", Education: ptr("SLTP"), SortOrder: 4},
	}
	for i := range bpdMembers {
		if err := model.Create(ctx, &bpdMembers[i]); err != nil {
			return err
		}
	}

	return nil
}
