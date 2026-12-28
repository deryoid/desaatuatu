package feature_test

import (
	"net/url"
	"testing"

	"app/tests"
)

func TestDesaAtuAtuPublicRoutesAndServices(t *testing.T) {
	client := tests.New(t)
	client.Seed("database")

	// Beranda
	client.Get("/").AssertOK().AssertInertia("Home")

	// Profil & Kelembagaan
	client.Get("/halaman/visi-dan-misi").AssertOK().AssertInertia("Pages/Show")
	client.Get("/ppid").AssertOK().AssertInertia("Pages/PPID")
	client.Get("/wilayah").AssertOK().AssertInertia("Profile/Wilayah")
	client.Get("/peta").AssertOK().AssertInertia("Profile/Peta")
	client.Get("/pemerintah").AssertOK().AssertInertia("Profile/Pemerintah")
	client.Get("/idm-sdgs").AssertOK().AssertInertia("Profile/IDMSDGs")
	client.Get("/lembaga").AssertOK().AssertInertia("Profile/Lembaga")

	// Statistik & Transparansi
	client.Get("/statistik").AssertOK().AssertInertia("Statistics/Index")
	client.Get("/kesehatan").AssertOK().AssertInertia("Statistics/Health")
	client.Get("/apbdes").AssertOK().AssertInertia("Transparency/Apbdes")
	client.Get("/pembangunan").AssertOK().AssertInertia("Transparency/Pembangunan")
	client.Get("/regulasi").AssertOK().AssertInertia("Transparency/Regulasi")
	client.Get("/bansos").AssertOK().AssertInertia("Transparency/Bansos")

	// Artikel, Galeri & Ekonomi
	client.Get("/artikel").AssertOK().AssertInertia("Articles/Index")
	client.Get("/galeri").AssertOK().AssertInertia("Articles/Galeri")
	client.Get("/lapak").AssertOK().AssertInertia("Economy/Lapak")
	client.Get("/bumdes").AssertOK().AssertInertia("Economy/Bumdes")
	client.Get("/potensi").AssertOK().AssertInertia("Economy/Potensi")

	// Layanan Mandiri & Pengaduan
	client.Get("/layanan-mandiri").AssertOK().AssertInertia("Services/LayananMandiri")
	client.Post("/layanan-mandiri", url.Values{
		"letter_type":    {"Surat Keterangan Domisili"},
		"applicant_name": {"Rahmat Hidayat"},
		"nik_last4":      {"0099"},
		"phone":          {"081234567890"},
		"address":        {"RT 003 RW 001 Desa Atu-Atu"},
		"purpose":        {"Persyaratan Administrasi Bank"},
	}).AssertOK().AssertInertia("Services/LayananMandiri")

	client.Get("/pengaduan").AssertOK().AssertInertia("Services/Pengaduan")
	client.Post("/pengaduan", url.Values{
		"reporter_name": {"Siti Aminah"},
		"phone":         {"081298765432"},
		"category":      {"Infrastruktur"},
		"title":         {"Lampu Jalan Padam"},
		"description":   {"Lampu penerangan jalan di RT 004 mati sejak kemarin."},
		"location":      {"RT 004 Dusun I"},
	}).AssertRedirect("/pengaduan")

	// Chatbot & Cuaca
	client.Get("/chatbot").AssertOK().AssertInertia("Services/Chatbot")
	client.PostJSON("/chatbot/ask", map[string]any{
		"question": "Berapa jumlah penduduk Desa Atu-Atu?",
	}).AssertOK()
	client.Get("/cuaca").AssertOK().AssertInertia("Services/Cuaca")

	// Admin auth guard
	client.Get("/admin").AssertRedirect("/login")
}
