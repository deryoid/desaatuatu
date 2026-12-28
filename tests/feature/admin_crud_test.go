package feature_test

import (
	"fmt"
	"net/url"
	"testing"

	"go.laravel.com/db"
	"go.laravel.com/model"

	"app/database/factories"
	"app/models"
	"app/tests"
)

func TestAdminContentAndGovernanceCrud(t *testing.T) {
	client := tests.New(t)
	client.Seed("database")

	user := client.Create(factories.User)
	authed := client.ActingAs(&user)

	// Lapak toggle & delete
	product, err := model.Query[models.LapakProduct]().First(client.Context())
	if err != nil {
		t.Fatalf("expected seeded lapak product: %v", err)
	}
	authed.Patch(fmt.Sprintf("/admin/lapak/%d/toggle", product.ID), url.Values{}).AssertRedirect("/admin")
	authed.Delete(fmt.Sprintf("/admin/lapak/%d", product.ID)).AssertRedirect("/admin")
	client.AssertDatabaseMissing("lapak_products", db.Values{"id": product.ID})

	// Pages / PPID CRUD + validation
	authed.From("/admin").Post("/admin/halaman", url.Values{}).AssertInvalid("title", "category", "content")
	authed.Post("/admin/halaman", url.Values{
		"title":    {"Daftar Informasi Publik 2025"},
		"category": {"ppid"},
		"summary":  {"Ringkasan DIP"},
		"content":  {"Konten lengkap DIP 2025."},
	}).AssertRedirect("/admin")
	client.AssertDatabaseHas("pages", db.Values{"title": "Daftar Informasi Publik 2025"})
	page, _ := model.Query[models.Page]().Where("title", "=", "Daftar Informasi Publik 2025").First(client.Context())
	authed.Delete(fmt.Sprintf("/admin/halaman/%d", page.ID)).AssertRedirect("/admin")
	client.AssertDatabaseMissing("pages", db.Values{"id": page.ID})

	// Gallery CRUD + validation
	authed.From("/admin").Post("/admin/galeri", url.Values{}).AssertInvalid("title", "category")
	authed.Post("/admin/galeri", url.Values{
		"title":       {"Gotong Royong RT 003"},
		"category":    {"kegiatan"},
		"image_count": {"5"},
		"event_date":  {"10 Mei 2025"},
	}).AssertRedirect("/admin")
	client.AssertDatabaseHas("galleries", db.Values{"title": "Gotong Royong RT 003"})
	gallery, _ := model.Query[models.Gallery]().Where("title", "=", "Gotong Royong RT 003").First(client.Context())
	authed.Delete(fmt.Sprintf("/admin/galeri/%d", gallery.ID)).AssertRedirect("/admin")
	client.AssertDatabaseMissing("galleries", db.Values{"id": gallery.ID})

	// Chatbot FAQ CRUD + validation
	authed.From("/admin").Post("/admin/faq", url.Values{}).AssertInvalid("keywords", "question", "answer", "category")
	authed.Post("/admin/faq", url.Values{
		"keywords": {"jam,buka,kantor"},
		"question": {"Jam buka kantor desa?"},
		"answer":   {"Senin-Jumat pukul 08.00-16.00 WITA."},
		"category": {"layanan"},
	}).AssertRedirect("/admin")
	client.AssertDatabaseHas("chatbot_faqs", db.Values{"question": "Jam buka kantor desa?"})
	faq, _ := model.Query[models.ChatbotFaq]().Where("question", "=", "Jam buka kantor desa?").First(client.Context())
	authed.Delete(fmt.Sprintf("/admin/faq/%d", faq.ID)).AssertRedirect("/admin")
	client.AssertDatabaseMissing("chatbot_faqs", db.Values{"id": faq.ID})

	// Aparatur Desa CRUD + validation
	authed.From("/admin").Post("/admin/aparatur", url.Values{}).AssertInvalid("name", "position", "unit_type")
	authed.Post("/admin/aparatur", url.Values{
		"name":      {"Ahmad Rifai"},
		"position":  {"Kepala Dusun II"},
		"unit_type": {"kadus"},
		"education": {"S1"},
	}).AssertRedirect("/admin")
	client.AssertDatabaseHas("village_officials", db.Values{"name": "Ahmad Rifai"})
	official, _ := model.Query[models.VillageOfficial]().Where("name", "=", "Ahmad Rifai").First(client.Context())
	authed.Delete(fmt.Sprintf("/admin/aparatur/%d", official.ID)).AssertRedirect("/admin")
	client.AssertDatabaseMissing("village_officials", db.Values{"id": official.ID})

	// Statistik Penduduk & Kesehatan CRUD
	authed.Post("/admin/statistik/penduduk", url.Values{
		"category":     {"pekerjaan"},
		"label":        {"Wiraswasta Baru"},
		"male_count":   {"15"},
		"female_count": {"10"},
		"year":         {"2025"},
	}).AssertRedirect("/admin")
	client.AssertDatabaseHas("population_statistics", db.Values{"label": "Wiraswasta Baru", "total_count": 25})
	pop, _ := model.Query[models.PopulationStatistic]().Where("label", "=", "Wiraswasta Baru").First(client.Context())
	authed.Delete(fmt.Sprintf("/admin/statistik/penduduk/%d", pop.ID)).AssertRedirect("/admin")
	client.AssertDatabaseMissing("population_statistics", db.Values{"id": pop.ID})

	authed.Post("/admin/statistik/kesehatan", url.Values{
		"category":     {"posyandu"},
		"label":        {"Ibu Hamil Terpantau"},
		"value_number": {"40"},
		"unit":         {"orang"},
		"year":         {"2025"},
	}).AssertRedirect("/admin")
	client.AssertDatabaseHas("health_statistics", db.Values{"label": "Ibu Hamil Terpantau"})
	health, _ := model.Query[models.HealthStatistic]().Where("label", "=", "Ibu Hamil Terpantau").First(client.Context())
	authed.Delete(fmt.Sprintf("/admin/statistik/kesehatan/%d", health.ID)).AssertRedirect("/admin")
	client.AssertDatabaseMissing("health_statistics", db.Values{"id": health.ID})
}

func TestAdminTransparencyCrud(t *testing.T) {
	client := tests.New(t)
	client.Seed("database")

	user := client.Create(factories.User)
	authed := client.ActingAs(&user)

	apbdesYear, err := model.Query[models.ApbdesYear]().First(client.Context())
	if err != nil {
		t.Fatalf("expected seeded apbdes year: %v", err)
	}

	// APBDes Item CRUD
	authed.From("/admin").Post("/admin/apbdes", url.Values{}).AssertInvalid("apbdes_year_id", "type", "category", "name")
	authed.Post("/admin/apbdes", url.Values{
		"apbdes_year_id":  {fmt.Sprintf("%d", apbdesYear.ID)},
		"type":            {"belanja"},
		"category":        {"Pembangunan"},
		"name":            {"Pengadaan Lampu Jalan"},
		"budget_amount":   {"25000000"},
		"realized_amount": {"10000000"},
	}).AssertRedirect("/admin")
	client.AssertDatabaseHas("apbdes_items", db.Values{"name": "Pengadaan Lampu Jalan"})
	item, _ := model.Query[models.ApbdesItem]().Where("name", "=", "Pengadaan Lampu Jalan").First(client.Context())
	authed.Delete(fmt.Sprintf("/admin/apbdes/%d", item.ID)).AssertRedirect("/admin")
	client.AssertDatabaseMissing("apbdes_items", db.Values{"id": item.ID})

	// Pembangunan CRUD + progress update
	authed.Post("/admin/pembangunan", url.Values{
		"title":          {"Paving Halaman Posyandu"},
		"location":       {"RT 002 RW 001"},
		"year":           {"2025"},
		"budget_amount":  {"35000000"},
		"funding_source": {"Dana Desa"},
		"progress_pct":   {"50"},
		"status":         {"berjalan"},
	}).AssertRedirect("/admin")
	client.AssertDatabaseHas("development_projects", db.Values{"title": "Paving Halaman Posyandu"})
	proj, _ := model.Query[models.DevelopmentProject]().Where("title", "=", "Paving Halaman Posyandu").First(client.Context())
	authed.PatchJSON(fmt.Sprintf("/admin/pembangunan/%d", proj.ID), map[string]any{
		"progress_pct": 100,
		"status":       "selesai",
	}).AssertRedirect("/admin")
	client.AssertDatabaseHas("development_projects", db.Values{"id": proj.ID, "progress_pct": 100, "status": "selesai"})
	authed.Delete(fmt.Sprintf("/admin/pembangunan/%d", proj.ID)).AssertRedirect("/admin")
	client.AssertDatabaseMissing("development_projects", db.Values{"id": proj.ID})

	// Produk Hukum CRUD
	authed.Post("/admin/regulasi", url.Values{
		"title":  {"Perdes Pengelolaan Sampah"},
		"number": {"04"},
		"year":   {"2025"},
		"type":   {"perdes"},
	}).AssertRedirect("/admin")
	client.AssertDatabaseHas("legal_products", db.Values{"title": "Perdes Pengelolaan Sampah"})
	legal, _ := model.Query[models.LegalProduct]().Where("title", "=", "Perdes Pengelolaan Sampah").First(client.Context())
	authed.Delete(fmt.Sprintf("/admin/regulasi/%d", legal.ID)).AssertRedirect("/admin")
	client.AssertDatabaseMissing("legal_products", db.Values{"id": legal.ID})

	// Bansos CRUD
	authed.Post("/admin/bansos", url.Values{
		"program_name":   {"BLT-DD"},
		"recipient_name": {"Suharto"},
		"masked_nik":     {"630106******8899"},
		"dusun_rt":       {"RT 005 RW 002"},
		"year":           {"2025"},
		"amount":         {"300000"},
	}).AssertRedirect("/admin")
	client.AssertDatabaseHas("social_assistance_recipients", db.Values{"recipient_name": "Suharto"})
	bansos, _ := model.Query[models.SocialAssistanceRecipient]().Where("recipient_name", "=", "Suharto").First(client.Context())
	authed.Delete(fmt.Sprintf("/admin/bansos/%d", bansos.ID)).AssertRedirect("/admin")
	client.AssertDatabaseMissing("social_assistance_recipients", db.Values{"id": bansos.ID})
}

func TestAdminUpdateAllResources(t *testing.T) {
	client := tests.New(t)
	client.Seed("database")

	user := client.Create(factories.User)
	authed := client.ActingAs(&user)

	// Article
	article, _ := model.Query[models.Article]().First(client.Context())
	authed.PatchJSON(fmt.Sprintf("/admin/artikel/%d", article.ID), map[string]any{
		"title":    "Judul Artikel Diperbarui",
		"category": "berita-desa",
		"excerpt":  "Ringkasan diperbarui",
		"content":  "Konten diperbarui",
	}).AssertRedirect("/admin")
	client.AssertDatabaseHas("articles", db.Values{"id": article.ID, "title": "Judul Artikel Diperbarui"})

	// Lapak
	product, _ := model.Query[models.LapakProduct]().First(client.Context())
	authed.PatchJSON(fmt.Sprintf("/admin/lapak/%d", product.ID), map[string]any{
		"name":         "Produk Lapak Diperbarui",
		"category":     "umkm",
		"seller_name":  "UMKM Atu-Atu",
		"seller_phone": "6281111222233",
		"price":        45000,
		"unit":         "pack",
		"description":  "Deskripsi baru",
	}).AssertRedirect("/admin")
	client.AssertDatabaseHas("lapak_products", db.Values{"id": product.ID, "name": "Produk Lapak Diperbarui"})

	// Page
	page, _ := model.Query[models.Page]().First(client.Context())
	authed.PatchJSON(fmt.Sprintf("/admin/halaman/%d", page.ID), map[string]any{
		"title":    "Halaman Diperbarui",
		"category": "ppid",
		"summary":  "Ringkasan baru",
		"content":  "Isi halaman diperbarui",
	}).AssertRedirect("/admin")
	client.AssertDatabaseHas("pages", db.Values{"id": page.ID, "title": "Halaman Diperbarui"})

	// Gallery
	gallery, _ := model.Query[models.Gallery]().First(client.Context())
	authed.PatchJSON(fmt.Sprintf("/admin/galeri/%d", gallery.ID), map[string]any{
		"title":       "Galeri Diperbarui",
		"category":    "kegiatan",
		"image_count": 12,
	}).AssertRedirect("/admin")
	client.AssertDatabaseHas("galleries", db.Values{"id": gallery.ID, "title": "Galeri Diperbarui"})

	// FAQ
	faq, _ := model.Query[models.ChatbotFaq]().First(client.Context())
	authed.PatchJSON(fmt.Sprintf("/admin/faq/%d", faq.ID), map[string]any{
		"keywords": "alamat,kantor",
		"question": "Pertanyaan Diperbarui?",
		"answer":   "Jawaban Diperbarui",
		"category": "profil",
	}).AssertRedirect("/admin")
	client.AssertDatabaseHas("chatbot_faqs", db.Values{"id": faq.ID, "question": "Pertanyaan Diperbarui?"})

	// Official
	official, _ := model.Query[models.VillageOfficial]().First(client.Context())
	authed.PatchJSON(fmt.Sprintf("/admin/aparatur/%d", official.ID), map[string]any{
		"name":      "Aparatur Diperbarui",
		"position":  "Sekretaris Desa",
		"unit_type": "pemdes",
		"education": "S1",
	}).AssertRedirect("/admin")
	client.AssertDatabaseHas("village_officials", db.Values{"id": official.ID, "name": "Aparatur Diperbarui"})

	// Population & Health stats
	pop, _ := model.Query[models.PopulationStatistic]().First(client.Context())
	authed.PatchJSON(fmt.Sprintf("/admin/statistik/penduduk/%d", pop.ID), map[string]any{
		"category":     pop.Category,
		"label":        "Statistik Diperbarui",
		"male_count":   30,
		"female_count": 20,
		"year":         2025,
	}).AssertRedirect("/admin")
	client.AssertDatabaseHas("population_statistics", db.Values{"id": pop.ID, "label": "Statistik Diperbarui", "total_count": 50})

	health, _ := model.Query[models.HealthStatistic]().First(client.Context())
	authed.PatchJSON(fmt.Sprintf("/admin/statistik/kesehatan/%d", health.ID), map[string]any{
		"category":     health.Category,
		"label":        "Kesehatan Diperbarui",
		"value_number": 99,
		"unit":         "orang",
		"year":         2025,
	}).AssertRedirect("/admin")
	client.AssertDatabaseHas("health_statistics", db.Values{"id": health.ID, "label": "Kesehatan Diperbarui"})

	// APBDes item, Project, Legal Product, Bansos
	apbdesYear, _ := model.Query[models.ApbdesYear]().First(client.Context())
	apbdesItem, _ := model.Query[models.ApbdesItem]().First(client.Context())
	authed.PatchJSON(fmt.Sprintf("/admin/apbdes/%d", apbdesItem.ID), map[string]any{
		"apbdes_year_id":  apbdesYear.ID,
		"type":            "belanja",
		"category":        "Pembangunan",
		"name":            "APBDes Diperbarui",
		"budget_amount":   50000000,
		"realized_amount": 25000000,
	}).AssertRedirect("/admin")
	client.AssertDatabaseHas("apbdes_items", db.Values{"id": apbdesItem.ID, "name": "APBDes Diperbarui"})

	project, _ := model.Query[models.DevelopmentProject]().First(client.Context())
	authed.PutJSON(fmt.Sprintf("/admin/pembangunan/%d", project.ID), map[string]any{
		"title":          "Proyek Diperbarui",
		"location":       "RT 001",
		"year":           2025,
		"budget_amount":  60000000,
		"funding_source": "Dana Desa",
		"progress_pct":   75,
		"status":         "berjalan",
	}).AssertRedirect("/admin")
	client.AssertDatabaseHas("development_projects", db.Values{"id": project.ID, "title": "Proyek Diperbarui"})

	legal, _ := model.Query[models.LegalProduct]().First(client.Context())
	authed.PatchJSON(fmt.Sprintf("/admin/regulasi/%d", legal.ID), map[string]any{
		"title":  "Regulasi Diperbarui",
		"number": "99",
		"year":   2025,
		"type":   "perdes",
	}).AssertRedirect("/admin")
	client.AssertDatabaseHas("legal_products", db.Values{"id": legal.ID, "title": "Regulasi Diperbarui"})

	bansos, _ := model.Query[models.SocialAssistanceRecipient]().First(client.Context())
	authed.PatchJSON(fmt.Sprintf("/admin/bansos/%d", bansos.ID), map[string]any{
		"program_name":   "BLT-DD",
		"recipient_name": "Penerima Diperbarui",
		"masked_nik":     "630106******0001",
		"dusun_rt":       "RT 001",
		"year":           2025,
		"amount":         300000,
	}).AssertRedirect("/admin")
	client.AssertDatabaseHas("social_assistance_recipients", db.Values{"id": bansos.ID, "recipient_name": "Penerima Diperbarui"})
}
