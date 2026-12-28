package feature_test

import (
	"net/url"
	"testing"

	"go.laravel.com/db"
	"go.laravel.com/model"

	"app/models"
	"app/tests"
)

func TestLayananMandiriValidationAndTracking(t *testing.T) {
	client := tests.New(t)
	client.Seed("database")

	// Empty submission triggers validation errors on all required fields.
	client.From("/layanan-mandiri").
		Post("/layanan-mandiri", url.Values{}).
		AssertInvalid("letter_type", "applicant_name", "nik_last4", "phone", "address", "purpose")

	// Valid submission persists to DB and can be tracked by ticket code.
	client.Post("/layanan-mandiri", url.Values{
		"letter_type":    {"Surat Keterangan Domisili"},
		"applicant_name": {"Budi Santoso"},
		"nik_last4":      {"1234"},
		"phone":          {"081234567899"},
		"address":        {"RT 002 RW 001 Desa Atu-Atu"},
		"purpose":        {"Pembukaan Rekening"},
	}).AssertOK().AssertInertia("Services/LayananMandiri")

	client.AssertDatabaseHas("citizen_requests", db.Values{
		"applicant_name": "Budi Santoso",
		"nik_last4":      "1234",
		"status":         "menunggu",
	})

	req, err := model.Query[models.CitizenRequest]().
		Where("applicant_name", "=", "Budi Santoso").
		First(client.Context())
	if err != nil {
		t.Fatalf("expected created citizen request: %v", err)
	}

	client.Get("/layanan-mandiri?tiket=" + req.TicketCode).
		AssertOK().
		AssertInertia("Services/LayananMandiri")
}

func TestPengaduanValidationAndCreation(t *testing.T) {
	client := tests.New(t)
	client.Seed("database")

	client.From("/pengaduan").
		Post("/pengaduan", url.Values{}).
		AssertInvalid("reporter_name", "phone", "category", "title", "description")

	client.Post("/pengaduan", url.Values{
		"reporter_name": {"Ahmad Fauzi"},
		"phone":         {"081355556666"},
		"category":      {"Infrastruktur"},
		"title":         {"Drainase Tersumbat"},
		"description":   {"Saluran air di depan balai desa perlu dibersihkan."},
		"location":      {"RT 003 RW 001"},
	}).AssertRedirect("/pengaduan")

	client.AssertDatabaseHas("complaints", db.Values{
		"reporter_name": "Ahmad Fauzi",
		"title":         "Drainase Tersumbat",
		"status":        "baru",
	})
}

func TestChatbotValidationAndResponse(t *testing.T) {
	client := tests.New(t)
	client.Seed("database")

	client.PostJSON("/chatbot/ask", map[string]any{
		"question": "",
	}).AssertUnprocessable().AssertInvalid("question")

	client.PostJSON("/chatbot/ask", map[string]any{
		"question": "Di mana alamat kantor desa?",
	}).AssertOK().AssertJSONStructure([]string{"answer"})
}

func TestArticleShowAndNotFoundFallback(t *testing.T) {
	client := tests.New(t)
	client.Seed("database")

	article, err := model.Query[models.Article]().First(client.Context())
	if err != nil {
		t.Fatalf("expected seeded article: %v", err)
	}

	client.Get("/artikel/" + article.Slug).
		AssertOK().
		AssertInertia("Articles/Show")

	client.Get("/halaman-yang-tidak-ada").
		AssertNotFound()
}
