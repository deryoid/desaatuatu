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

func TestAdminAuthenticationFlow(t *testing.T) {
	client := tests.New(t)
	client.Seed("database")

	client.Get("/login").AssertOK().AssertInertia("Auth/Login")

	// Missing fields fail validation.
	client.From("/login").
		Post("/login", url.Values{}).
		AssertInvalid("email", "password")

	// Seeded admin can log in with email + password.
	client.Post("/login", url.Values{
		"email":    {"admin@desaatuatu.desa.id"},
		"password": {"password"},
	}).AssertRedirect("/admin")

	client.Post("/logout", url.Values{}).
		AssertRedirect("/")
}

func TestAdminDashboardAndCrudWithValidation(t *testing.T) {
	client := tests.New(t)
	client.Seed("database")

	user := client.Create(factories.User)
	authed := client.ActingAs(&user)

	authed.Get("/admin").AssertOK().AssertInertia("Admin/Dashboard")

	// 1. Article creation validation + persistence + deletion.
	authed.From("/admin").
		Post("/admin/artikel", url.Values{}).
		AssertInvalid("title", "category", "excerpt", "content")

	authed.Post("/admin/artikel", url.Values{
		"title":    {"Musrenbang Desa Atu-Atu 2025"},
		"category": {"berita-desa"},
		"excerpt":  {"Ringkasan musrenbang desa."},
		"content":  {"Isi lengkap berita musrenbang Desa Atu-Atu."},
	}).AssertRedirect("/admin")

	client.AssertDatabaseHas("articles", db.Values{
		"title":    "Musrenbang Desa Atu-Atu 2025",
		"category": "berita-desa",
	})

	createdArticle, err := model.Query[models.Article]().
		Where("title", "=", "Musrenbang Desa Atu-Atu 2025").
		First(client.Context())
	if err != nil {
		t.Fatalf("expected created article: %v", err)
	}

	authed.Delete(fmt.Sprintf("/admin/artikel/%d", createdArticle.ID)).
		AssertRedirect("/admin")

	client.AssertDatabaseMissing("articles", db.Values{
		"id": createdArticle.ID,
	})

	// 2. Citizen request status update validation + persistence.
	req := models.CitizenRequest{
		TicketCode:    "SRT-999001",
		LetterType:    "Surat Keterangan Usaha",
		ApplicantName: "Hendra",
		NIKLast4:      "4321",
		Phone:         "081200001111",
		Address:       "RT 001 Desa Atu-Atu",
		Purpose:       "Pengajuan KUR",
		Status:        "menunggu",
	}
	if err := model.Create(client.Context(), &req); err != nil {
		t.Fatalf("failed to create citizen request: %v", err)
	}

	authed.PatchJSON(fmt.Sprintf("/admin/layanan/%d", req.ID), map[string]any{
		"status": "invalid-status",
	}).AssertUnprocessable().AssertInvalid("status")

	authed.PatchJSON(fmt.Sprintf("/admin/layanan/%d", req.ID), map[string]any{
		"status": "selesai",
		"notes":  "Surat sudah ditandatangani Kepala Desa.",
	}).AssertRedirect("/admin")

	client.AssertDatabaseHas("citizen_requests", db.Values{
		"id":     req.ID,
		"status": "selesai",
	})

	// 3. Complaint status update validation + persistence.
	comp := models.Complaint{
		TicketCode:   "LPR-999001",
		ReporterName: "Rina",
		Phone:        "081200002222",
		Category:     "Kebersihan",
		Title:        "Sampah Menumpuk",
		Description:  "Perlu pengangkutan di TPS.",
		Status:       "baru",
	}
	if err := model.Create(client.Context(), &comp); err != nil {
		t.Fatalf("failed to create complaint: %v", err)
	}

	authed.PatchJSON(fmt.Sprintf("/admin/pengaduan/%d", comp.ID), map[string]any{
		"status": "",
	}).AssertUnprocessable().AssertInvalid("status")

	authed.PatchJSON(fmt.Sprintf("/admin/pengaduan/%d", comp.ID), map[string]any{
		"status": "ditindaklanjuti",
		"notes":  "Petugas kebersihan sudah dijadwalkan.",
	}).AssertRedirect("/admin")

	client.AssertDatabaseHas("complaints", db.Values{
		"id":     comp.ID,
		"status": "ditindaklanjuti",
	})

	// 4. Lapak product creation validation + persistence.
	authed.From("/admin").
		Post("/admin/lapak", url.Values{}).
		AssertInvalid("name", "category", "seller_name", "seller_phone")

	authed.Post("/admin/lapak", url.Values{
		"name":         {"Durian Otong Atu-Atu"},
		"category":     {"pertanian"},
		"seller_name":  {"Kelompok Tani Maju"},
		"seller_phone": {"6281234567890"},
		"price":        {"50000"},
		"unit":         {"buah"},
		"description":  {"Durian segar langsung dari kebun Desa Atu-Atu."},
	}).AssertRedirect("/admin")

	client.AssertDatabaseHas("lapak_products", db.Values{
		"name":     "Durian Otong Atu-Atu",
		"category": "pertanian",
	})

	// 5. Village setting update validation + persistence.
	authed.PatchJSON("/admin/pengaturan", map[string]any{
		"key":   "",
		"value": "",
	}).AssertUnprocessable().AssertInvalid("key", "value")

	authed.PatchJSON("/admin/pengaturan", map[string]any{
		"key":   "tagline",
		"value": "Desa Atu-Atu Maju dan Transparan",
	}).AssertRedirect("/admin")

	client.AssertDatabaseHas("village_settings", db.Values{
		"key":   "tagline",
		"value": "Desa Atu-Atu Maju dan Transparan",
	})
}
