package admin

import (
	"fmt"
	"strings"
	"time"

	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
)

func makeSlug(title string) string {
	s := strings.ToLower(strings.TrimSpace(title))
	s = strings.ReplaceAll(s, " ", "-")
	return fmt.Sprintf("%s-%d", s, time.Now().Unix()%10000)
}

type PageForm struct {
	Title    string `json:"title"`
	Category string `json:"category"`
	Summary  string `json:"summary"`
	Content  string `json:"content"`
}

func (f *PageForm) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Title, rule.Required, rule.Max(200)),
		rule.Field(&f.Category, rule.Required, rule.In("profil", "ppid")),
		rule.Field(&f.Summary, rule.Max(500)),
		rule.Field(&f.Content, rule.Required),
	)
}

func StorePage(r *web.Request) *web.Response {
	form, err := r.Validate[PageForm]()
	if err != nil {
		return web.Fail(err)
	}
	var summary *string
	if form.Summary != "" {
		summary = &form.Summary
	}
	page := models.Page{
		Title:       form.Title,
		Slug:        makeSlug(form.Title),
		Category:    form.Category,
		Summary:     summary,
		Content:     form.Content,
		IsPublished: true,
		SortOrder:   99,
	}
	if err := model.Create(r, &page); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Halaman / dokumen PPID berhasil ditambahkan.")
	return web.Redirect("/admin")
}

func UpdatePage(r *web.Request) *web.Response {
	page, err := model.FromRoute[models.Page](r, "page")
	if err != nil {
		return web.Fail(err)
	}
	form, err := r.Validate[PageForm]()
	if err != nil {
		return web.Fail(err)
	}
	var summary *string
	if form.Summary != "" {
		summary = &form.Summary
	}
	page.Title = form.Title
	page.Category = form.Category
	page.Summary = summary
	page.Content = form.Content
	if err := model.Save(r, &page); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Halaman / dokumen PPID berhasil diperbarui.")
	return web.Redirect("/admin")
}

func DestroyPage(r *web.Request) *web.Response {
	page, err := model.FromRoute[models.Page](r, "page")
	if err != nil {
		return web.Fail(err)
	}
	if err := model.Delete(r, &page); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Halaman berhasil dihapus.")
	return web.Redirect("/admin")
}

type GalleryForm struct {
	Title       string        `json:"title"`
	Category    string        `json:"category"`
	Description string        `json:"description"`
	EventDate   string        `json:"event_date"`
	ImageCount  int           `json:"image_count"`
	Cover       *web.Upload   `json:"cover"`
	CoverURL    string        `json:"cover_url"`
	RemoveCover bool          `json:"remove_cover"`
	Photos      []*web.Upload `json:"photos"`
}

func (f *GalleryForm) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Title, rule.Required, rule.Max(180)),
		rule.Field(&f.Category, rule.Required, rule.Max(60)),
		rule.Field(&f.ImageCount, rule.Min(0)),
		rule.Field(&f.Cover, rule.Image, rule.Max(5120)),
		rule.Field(&f.CoverURL, rule.Max(500)),
		rule.Field(&f.Photos, rule.Max(20), rule.Each(rule.Image, rule.Max(5120))),
	)
}

func saveGalleryPhotos(r *web.Request, gallery *models.Gallery, files []*web.Upload, startOrder int) error {
	for idx, file := range files {
		if file == nil {
			continue
		}
		url, err := storePublicImage(r, file, "galeri")
		if err != nil {
			return err
		}
		photo := models.GalleryPhoto{
			GalleryID: gallery.ID,
			ImageURL:  url,
			SortOrder: startOrder + idx + 1,
		}
		if err := model.Create(r, &photo); err != nil {
			return err
		}
		if gallery.CoverURL == nil {
			gallery.CoverURL = &url
		}
	}
	return nil
}

func syncGalleryImageCount(r *web.Request, gallery *models.Gallery, requestedCount int) error {
	photoCount, err := model.Query[models.GalleryPhoto]().
		Where("gallery_id", "=", gallery.ID).
		Count(r)
	if err != nil {
		return err
	}
	if photoCount > 0 {
		gallery.ImageCount = photoCount
	} else if requestedCount >= 1 {
		gallery.ImageCount = requestedCount
	} else {
		gallery.ImageCount = 1
	}
	return nil
}

func StoreGallery(r *web.Request) *web.Response {
	form, err := r.Validate[GalleryForm]()
	if err != nil {
		return web.Fail(err)
	}
	coverURL, err := resolvePhotoURL(r, form.Cover, form.CoverURL, nil, false, "galeri")
	if err != nil {
		return web.Fail(err)
	}
	var desc, eventDate *string
	if form.Description != "" {
		desc = &form.Description
	}
	if form.EventDate != "" {
		eventDate = &form.EventDate
	}
	count := form.ImageCount
	if len(form.Photos) > 0 {
		count = len(form.Photos)
	} else if count < 1 {
		count = 1
	}
	gallery := models.Gallery{
		Title:       form.Title,
		Slug:        makeSlug(form.Title),
		Category:    form.Category,
		Description: desc,
		CoverURL:    coverURL,
		EventDate:   eventDate,
		ImageCount:  count,
	}
	if err := model.Create(r, &gallery); err != nil {
		return web.Fail(err)
	}
	if len(form.Photos) > 0 {
		if err := saveGalleryPhotos(r, &gallery, form.Photos, 0); err != nil {
			return web.Fail(err)
		}
		if err := model.Save(r, &gallery); err != nil {
			return web.Fail(err)
		}
	}
	inertia.Flash(r, "toast", "Album galeri berhasil ditambahkan.")
	return web.Redirect("/admin")
}

func UpdateGallery(r *web.Request) *web.Response {
	gallery, err := model.FromRoute[models.Gallery](r, "gallery")
	if err != nil {
		return web.Fail(err)
	}
	form, err := r.Validate[GalleryForm]()
	if err != nil {
		return web.Fail(err)
	}
	coverURL, err := resolvePhotoURL(r, form.Cover, form.CoverURL, gallery.CoverURL, form.RemoveCover, "galeri")
	if err != nil {
		return web.Fail(err)
	}
	var desc, eventDate *string
	if form.Description != "" {
		desc = &form.Description
	}
	if form.EventDate != "" {
		eventDate = &form.EventDate
	}
	gallery.Title = form.Title
	gallery.Category = form.Category
	gallery.Description = desc
	gallery.CoverURL = coverURL
	gallery.EventDate = eventDate
	if len(form.Photos) > 0 {
		existingCount, _ := model.Query[models.GalleryPhoto]().
			Where("gallery_id", "=", gallery.ID).
			Count(r)
		if err := saveGalleryPhotos(r, &gallery, form.Photos, existingCount); err != nil {
			return web.Fail(err)
		}
	}
	if err := syncGalleryImageCount(r, &gallery, form.ImageCount); err != nil {
		return web.Fail(err)
	}
	if err := model.Save(r, &gallery); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Album galeri berhasil diperbarui.")
	return web.Redirect("/admin")
}

func DestroyGallery(r *web.Request) *web.Response {
	gallery, err := model.FromRoute[models.Gallery](r, "gallery")
	if err != nil {
		return web.Fail(err)
	}
	photos, _ := model.Query[models.GalleryPhoto]().Where("gallery_id", "=", gallery.ID).Get(r)
	for i := range photos {
		img := photos[i].ImageURL
		deletePublicImage(r, &img)
	}
	deletePublicImage(r, gallery.CoverURL)
	if err := model.Delete(r, &gallery); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Album galeri dihapus.")
	return web.Redirect("/admin")
}

func DestroyGalleryPhoto(r *web.Request) *web.Response {
	photo, err := model.FromRoute[models.GalleryPhoto](r, "photo")
	if err != nil {
		return web.Fail(err)
	}
	img := photo.ImageURL
	deletePublicImage(r, &img)
	galleryID := photo.GalleryID
	if err := model.Delete(r, &photo); err != nil {
		return web.Fail(err)
	}
	if gallery, err := model.Find[models.Gallery](r, galleryID); err == nil {
		if gallery.CoverURL != nil && *gallery.CoverURL == img {
			gallery.CoverURL = nil
			if next, err := model.Query[models.GalleryPhoto]().Where("gallery_id", "=", gallery.ID).OrderBy("sort_order").First(r); err == nil {
				nextURL := next.ImageURL
				gallery.CoverURL = &nextURL
			}
		}
		_ = syncGalleryImageCount(r, &gallery, 1)
		_ = model.Save(r, &gallery)
	}
	inertia.Flash(r, "toast", "Foto galeri dihapus.")
	return web.Redirect("/admin")
}

type FaqForm struct {
	Keywords string `json:"keywords"`
	Question string `json:"question"`
	Answer   string `json:"answer"`
	Category string `json:"category"`
}

func (f *FaqForm) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Keywords, rule.Required, rule.Max(255)),
		rule.Field(&f.Question, rule.Required, rule.Max(255)),
		rule.Field(&f.Answer, rule.Required),
		rule.Field(&f.Category, rule.Required, rule.Max(60)),
	)
}

func StoreFaq(r *web.Request) *web.Response {
	form, err := r.Validate[FaqForm]()
	if err != nil {
		return web.Fail(err)
	}
	faq := models.ChatbotFaq{
		Keywords:  form.Keywords,
		Question:  form.Question,
		Answer:    form.Answer,
		Category:  form.Category,
		SortOrder: 99,
	}
	if err := model.Create(r, &faq); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "FAQ Chatbot berhasil ditambahkan.")
	return web.Redirect("/admin")
}

func UpdateFaq(r *web.Request) *web.Response {
	faq, err := model.FromRoute[models.ChatbotFaq](r, "faq")
	if err != nil {
		return web.Fail(err)
	}
	form, err := r.Validate[FaqForm]()
	if err != nil {
		return web.Fail(err)
	}
	faq.Keywords = form.Keywords
	faq.Question = form.Question
	faq.Answer = form.Answer
	faq.Category = form.Category
	if err := model.Save(r, &faq); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "FAQ Chatbot berhasil diperbarui.")
	return web.Redirect("/admin")
}

func DestroyFaq(r *web.Request) *web.Response {
	faq, err := model.FromRoute[models.ChatbotFaq](r, "faq")
	if err != nil {
		return web.Fail(err)
	}
	if err := model.Delete(r, &faq); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "FAQ Chatbot dihapus.")
	return web.Redirect("/admin")
}
