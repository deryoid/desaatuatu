package feature_test

import (
	"bytes"
	"fmt"
	"image"
	"image/color"
	"image/png"
	"net/url"
	"strings"
	"testing"

	"go.laravel.com/laraveltest"
	"go.laravel.com/model"
	"go.laravel.com/webtest"

	"app/database/factories"
	"app/models"
	"app/tests"
)

func testPNGBytes(t *testing.T) []byte {
	t.Helper()

	img := image.NewRGBA(image.Rect(0, 0, 16, 16))
	for y := range 16 {
		for x := range 16 {
			img.Set(x, y, color.RGBA{R: 42, G: 125, B: 88, A: 255})
		}
	}

	var buf bytes.Buffer
	if err := png.Encode(&buf, img); err != nil {
		t.Fatalf("failed to encode test png: %v", err)
	}
	return buf.Bytes()
}

func TestAdminCanUploadPhotosForAllMediaEntities(t *testing.T) {
	client := tests.New(t, laraveltest.FakeDisk("public"))
	client.Seed("database")

	user := client.Create(factories.User)
	authed := client.ActingAs(&user)
	pngData := testPNGBytes(t)

	// 1. Galeri: cover + multiple photos + delete individual photo
	authed.Upload("/admin/galeri", url.Values{
		"title":      {"Festival Panen Raya"},
		"category":   {"kegiatan"},
		"event_date": {"10 Desember 2025"},
	},
		webtest.File{Field: "cover", Name: "cover.png", Content: pngData},
		webtest.File{Field: "photos[]", Name: "p1.png", Content: pngData},
		webtest.File{Field: "photos[]", Name: "p2.png", Content: pngData},
	).AssertRedirect("/admin")

	gallery, err := model.Query[models.Gallery]().
		With("photos").
		Where("title", "=", "Festival Panen Raya").
		First(client.Context())
	if err != nil {
		t.Fatalf("expected created gallery: %v", err)
	}
	if gallery.CoverURL == nil || !strings.HasPrefix(*gallery.CoverURL, "/storage/galeri/") {
		t.Fatalf("expected gallery cover_url in /storage/galeri/, got %v", gallery.CoverURL)
	}
	if len(gallery.Photos) != 2 {
		t.Fatalf("expected 2 gallery photos, got %d", len(gallery.Photos))
	}
	if gallery.ImageCount != 2 {
		t.Fatalf("expected gallery image_count=2, got %d", gallery.ImageCount)
	}
	client.Disk("public").AssertExists(strings.TrimPrefix(*gallery.CoverURL, "/storage/"))
	client.Disk("public").AssertExists(strings.TrimPrefix(gallery.Photos[0].ImageURL, "/storage/"))

	// Delete one photo from gallery
	deletedPhotoPath := strings.TrimPrefix(gallery.Photos[0].ImageURL, "/storage/")
	authed.Delete(fmt.Sprintf("/admin/galeri/foto/%d", gallery.Photos[0].ID)).AssertRedirect("/admin")
	client.Disk("public").AssertMissing(deletedPhotoPath)

	// 2. Lapak UMKM photo upload
	authed.Upload("/admin/lapak", url.Values{
		"name":         {"Kopi Rempah Atu-Atu"},
		"category":     {"umkm"},
		"seller_name":  {"Kelompok Wanita Tani"},
		"seller_phone": {"6281234567890"},
		"price":        {"25000"},
		"unit":         {"pack"},
		"description":  {"Racikan kopi lokal khas Pelaihari."},
	}, webtest.File{Field: "image", Name: "kopi.png", Content: pngData}).AssertRedirect("/admin")

	product, err := model.Query[models.LapakProduct]().
		Where("name", "=", "Kopi Rempah Atu-Atu").
		First(client.Context())
	if err != nil {
		t.Fatalf("expected created lapak product: %v", err)
	}
	if product.ImageURL == nil || !strings.HasPrefix(*product.ImageURL, "/storage/lapak/") {
		t.Fatalf("expected product image_url in /storage/lapak/, got %v", product.ImageURL)
	}
	client.Disk("public").AssertExists(strings.TrimPrefix(*product.ImageURL, "/storage/"))

	// 3. Article photo upload
	authed.Upload("/admin/artikel", url.Values{
		"title":    {"Panen Perdana Kebun Desa"},
		"category": {"berita-desa"},
		"excerpt":  {"Warga memanen hasil kebun bersama."},
		"content":  {"Berita lengkap panen perdana kebun Desa Atu-Atu."},
	}, webtest.File{Field: "image", Name: "panen.png", Content: pngData}).AssertRedirect("/admin")

	article, err := model.Query[models.Article]().
		Where("title", "=", "Panen Perdana Kebun Desa").
		First(client.Context())
	if err != nil {
		t.Fatalf("expected created article: %v", err)
	}
	if article.ImageURL == nil || !strings.HasPrefix(*article.ImageURL, "/storage/articles/") {
		t.Fatalf("expected article image_url in /storage/articles/, got %v", article.ImageURL)
	}
	client.Disk("public").AssertExists(strings.TrimPrefix(*article.ImageURL, "/storage/"))

	// 4. Village official photo upload
	authed.Upload("/admin/aparatur", url.Values{
		"name":      {"Siti Aminah"},
		"position":  {"Kasi Pelayanan"},
		"unit_type": {"pemdes"},
		"education": {"S1"},
	}, webtest.File{Field: "photo", Name: "siti.png", Content: pngData}).AssertRedirect("/admin")

	official, err := model.Query[models.VillageOfficial]().
		Where("name", "=", "Siti Aminah").
		First(client.Context())
	if err != nil {
		t.Fatalf("expected created official: %v", err)
	}
	if official.PhotoURL == nil || !strings.HasPrefix(*official.PhotoURL, "/storage/aparatur/") {
		t.Fatalf("expected official photo_url in /storage/aparatur/, got %v", official.PhotoURL)
	}
	client.Disk("public").AssertExists(strings.TrimPrefix(*official.PhotoURL, "/storage/"))

	// 5. Development project photo upload
	authed.Upload("/admin/pembangunan", url.Values{
		"title":          {"Renovasi Balai Posyandu"},
		"location":       {"Dusun II RT 006"},
		"year":           {"2025"},
		"budget_amount":  {"45000000"},
		"funding_source": {"Dana Desa"},
		"progress_pct":   {"60"},
		"status":         {"berjalan"},
	}, webtest.File{Field: "image", Name: "proyek.png", Content: pngData}).AssertRedirect("/admin")

	project, err := model.Query[models.DevelopmentProject]().
		Where("title", "=", "Renovasi Balai Posyandu").
		First(client.Context())
	if err != nil {
		t.Fatalf("expected created project: %v", err)
	}
	if project.ImageURL == nil || !strings.HasPrefix(*project.ImageURL, "/storage/pembangunan/") {
		t.Fatalf("expected project image_url in /storage/pembangunan/, got %v", project.ImageURL)
	}
	client.Disk("public").AssertExists(strings.TrimPrefix(*project.ImageURL, "/storage/"))

	// 6. Public pages render cleanly with uploaded media
	client.Get("/galeri").AssertOK().AssertInertia("Articles/Galeri")
	client.Get("/lapak").AssertOK().AssertInertia("Economy/Lapak")
	client.Get("/statistik").AssertOK().AssertInertia("Statistics/Index")
	client.Get("/kesehatan").AssertOK().AssertInertia("Statistics/Health")
}
