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

type ArticleForm struct {
	Title       string      `json:"title"`
	Category    string      `json:"category"`
	Excerpt     string      `json:"excerpt"`
	Content     string      `json:"content"`
	Image       *web.Upload `json:"image"`
	ImageURL    string      `json:"image_url"`
	RemoveImage bool        `json:"remove_image"`
}

func (f *ArticleForm) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Title, rule.Required, rule.Max(220)),
		rule.Field(&f.Category, rule.Required),
		rule.Field(&f.Excerpt, rule.Required),
		rule.Field(&f.Content, rule.Required),
		rule.Field(&f.Image, rule.Image, rule.Max(5120)),
		rule.Field(&f.ImageURL, rule.Max(500)),
	)
}

type StatusUpdateForm struct {
	Status string `json:"status"`
	Notes  string `json:"notes"`
}

func (f *StatusUpdateForm) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Status, rule.Required, rule.In("menunggu", "diproses", "selesai", "ditolak", "baru", "ditindaklanjuti")),
		rule.Field(&f.Notes, rule.Max(500)),
	)
}

type LapakForm struct {
	Name        string      `json:"name"`
	Category    string      `json:"category"`
	SellerName  string      `json:"seller_name"`
	SellerPhone string      `json:"seller_phone"`
	Price       int64       `json:"price"`
	Unit        string      `json:"unit"`
	Description string      `json:"description"`
	IsBumdes    bool        `json:"is_bumdes"`
	Image       *web.Upload `json:"image"`
	ImageURL    string      `json:"image_url"`
	RemoveImage bool        `json:"remove_image"`
}

func (f *LapakForm) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Name, rule.Required, rule.Max(180)),
		rule.Field(&f.Category, rule.Required),
		rule.Field(&f.SellerName, rule.Required, rule.Max(120)),
		rule.Field(&f.SellerPhone, rule.Required, rule.Max(20)),
		rule.Field(&f.Price, rule.Min(0)),
		rule.Field(&f.Unit, rule.Max(50)),
		rule.Field(&f.Image, rule.Image, rule.Max(5120)),
		rule.Field(&f.ImageURL, rule.Max(500)),
	)
}

type SettingForm struct {
	Key   string `json:"key"`
	Value string `json:"value"`
}

func (f *SettingForm) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Key, rule.Required, rule.Max(100)),
		rule.Field(&f.Value, rule.Required),
	)
}

func Dashboard(r *web.Request) *web.Response {
	articleCount, _ := model.Query[models.Article]().Count(r)
	requestCount, _ := model.Query[models.CitizenRequest]().Count(r)
	complaintCount, _ := model.Query[models.Complaint]().Count(r)
	lapakCount, _ := model.Query[models.LapakProduct]().Count(r)

	articles, _ := model.Query[models.Article]().OrderByDesc("id").Limit(20).Get(r)
	requests, _ := model.Query[models.CitizenRequest]().OrderByDesc("id").Limit(20).Get(r)
	complaints, _ := model.Query[models.Complaint]().OrderByDesc("id").Limit(20).Get(r)
	products, _ := model.Query[models.LapakProduct]().OrderByDesc("id").Limit(20).Get(r)
	settings, _ := model.Query[models.VillageSetting]().OrderBy("id").Get(r)
	pages, _ := model.Query[models.Page]().OrderBy("sort_order").Get(r)
	galleries, _ := model.Query[models.Gallery]().With("photos").OrderByDesc("id").Limit(30).Get(r)
	faqs, _ := model.Query[models.ChatbotFaq]().OrderBy("sort_order").Get(r)
	officials, _ := model.Query[models.VillageOfficial]().OrderBy("sort_order").Get(r)
	populationStats, _ := model.Query[models.PopulationStatistic]().OrderByDesc("id").Limit(30).Get(r)
	healthStats, _ := model.Query[models.HealthStatistic]().OrderByDesc("id").Limit(20).Get(r)
	apbdesYears, _ := model.Query[models.ApbdesYear]().OrderByDesc("year").Get(r)
	apbdesItems, _ := model.Query[models.ApbdesItem]().OrderByDesc("id").Limit(30).Get(r)
	projects, _ := model.Query[models.DevelopmentProject]().OrderByDesc("id").Limit(20).Get(r)
	legalProducts, _ := model.Query[models.LegalProduct]().OrderByDesc("id").Limit(20).Get(r)
	bansos, _ := model.Query[models.SocialAssistanceRecipient]().OrderByDesc("id").Limit(20).Get(r)
	users, _ := model.Query[models.User]().OrderBy("id").Get(r)
	currentUser := models.CurrentUser(r)

	return inertia.Render("Admin/Dashboard", inertia.Props{
		"stats": map[string]int{
			"articles":   articleCount,
			"requests":   requestCount,
			"complaints": complaintCount,
			"lapak":      lapakCount,
		},
		"articles":        articles,
		"requests":        requests,
		"complaints":      complaints,
		"products":        products,
		"settings":        settings,
		"pages":           pages,
		"galleries":       galleries,
		"faqs":            faqs,
		"officials":       officials,
		"populationStats": populationStats,
		"healthStats":     healthStats,
		"apbdesYears":     apbdesYears,
		"users":           users,
		"currentUser":     currentUser,
		"apbdesItems":     apbdesItems,
		"projects":        projects,
		"legalProducts":   legalProducts,
		"bansos":          bansos,
	})
}

func StoreArticle(r *web.Request) *web.Response {
	form, err := r.Validate[ArticleForm]()
	if err != nil {
		return web.Fail(err)
	}

	imageURL, err := resolvePhotoURL(r, form.Image, form.ImageURL, nil, false, "articles")
	if err != nil {
		return web.Fail(err)
	}

	now := time.Now()
	slug := strings.ToLower(strings.ReplaceAll(form.Title, " ", "-"))
	slug = fmt.Sprintf("%s-%d", slug, now.Unix()%10000)

	article := models.Article{
		Title:       form.Title,
		Slug:        slug,
		Category:    form.Category,
		Excerpt:     form.Excerpt,
		Content:     form.Content,
		ImageURL:    imageURL,
		AuthorName:  "Admin Desa Atu-Atu",
		IsFeatured:  true,
		PublishedAt: &now,
	}
	if err := model.Create(r, &article); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Artikel berhasil dipublikasikan.")
	return web.Redirect("/admin")
}

func UpdateArticle(r *web.Request) *web.Response {
	article, err := model.FromRoute[models.Article](r, "article")
	if err != nil {
		return web.Fail(err)
	}
	form, err := r.Validate[ArticleForm]()
	if err != nil {
		return web.Fail(err)
	}
	imageURL, err := resolvePhotoURL(r, form.Image, form.ImageURL, article.ImageURL, form.RemoveImage, "articles")
	if err != nil {
		return web.Fail(err)
	}
	article.Title = form.Title
	article.Category = form.Category
	article.Excerpt = form.Excerpt
	article.Content = form.Content
	article.ImageURL = imageURL
	if err := model.Save(r, &article); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Artikel berhasil diperbarui.")
	return web.Redirect("/admin")
}

func DestroyArticle(r *web.Request) *web.Response {
	article, err := model.FromRoute[models.Article](r, "article")
	if err != nil {
		return web.Fail(err)
	}
	deletePublicImage(r, article.ImageURL)
	if err := model.Delete(r, &article); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Artikel dihapus.")
	return web.Redirect("/admin")
}

func UpdateRequestStatus(r *web.Request) *web.Response {
	req, err := model.FromRoute[models.CitizenRequest](r, "request")
	if err != nil {
		return web.Fail(err)
	}
	form, err := r.Validate[StatusUpdateForm]()
	if err != nil {
		return web.Fail(err)
	}
	req.Status = form.Status
	if form.Notes != "" {
		req.AdminNotes = &form.Notes
	}
	if err := model.Save(r, &req); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Status permohonan surat diperbarui.")
	return web.Redirect("/admin")
}

func UpdateComplaintStatus(r *web.Request) *web.Response {
	comp, err := model.FromRoute[models.Complaint](r, "complaint")
	if err != nil {
		return web.Fail(err)
	}
	form, err := r.Validate[StatusUpdateForm]()
	if err != nil {
		return web.Fail(err)
	}
	comp.Status = form.Status
	if form.Notes != "" {
		comp.ResponseNotes = &form.Notes
	}
	if err := model.Save(r, &comp); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Status pengaduan diperbarui.")
	return web.Redirect("/admin")
}

func StoreLapak(r *web.Request) *web.Response {
	form, err := r.Validate[LapakForm]()
	if err != nil {
		return web.Fail(err)
	}
	imageURL, err := resolvePhotoURL(r, form.Image, form.ImageURL, nil, false, "lapak")
	if err != nil {
		return web.Fail(err)
	}
	slug := fmt.Sprintf("%s-%d", strings.ToLower(strings.ReplaceAll(form.Name, " ", "-")), time.Now().Unix()%10000)
	desc := form.Description
	product := models.LapakProduct{
		Name:        form.Name,
		Slug:        slug,
		Category:    form.Category,
		SellerName:  form.SellerName,
		SellerPhone: form.SellerPhone,
		Price:       form.Price,
		Unit:        form.Unit,
		Description: &desc,
		ImageURL:    imageURL,
		IsBumdes:    form.IsBumdes,
		IsActive:    true,
	}
	if err := model.Create(r, &product); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Produk Lapak Desa ditambahkan.")
	return web.Redirect("/admin")
}

func UpdateLapak(r *web.Request) *web.Response {
	product, err := model.FromRoute[models.LapakProduct](r, "product")
	if err != nil {
		return web.Fail(err)
	}
	form, err := r.Validate[LapakForm]()
	if err != nil {
		return web.Fail(err)
	}
	imageURL, err := resolvePhotoURL(r, form.Image, form.ImageURL, product.ImageURL, form.RemoveImage, "lapak")
	if err != nil {
		return web.Fail(err)
	}
	desc := form.Description
	product.Name = form.Name
	product.Category = form.Category
	product.SellerName = form.SellerName
	product.SellerPhone = form.SellerPhone
	product.Price = form.Price
	product.Unit = form.Unit
	product.Description = &desc
	product.ImageURL = imageURL
	product.IsBumdes = form.IsBumdes
	if err := model.Save(r, &product); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Produk Lapak Desa diperbarui.")
	return web.Redirect("/admin")
}

func ToggleLapak(r *web.Request) *web.Response {
	product, err := model.FromRoute[models.LapakProduct](r, "product")
	if err != nil {
		return web.Fail(err)
	}
	product.IsActive = !product.IsActive
	if err := model.Save(r, &product); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Status produk Lapak Desa diperbarui.")
	return web.Redirect("/admin")
}

func DestroyLapak(r *web.Request) *web.Response {
	product, err := model.FromRoute[models.LapakProduct](r, "product")
	if err != nil {
		return web.Fail(err)
	}
	deletePublicImage(r, product.ImageURL)
	if err := model.Delete(r, &product); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Produk Lapak Desa dihapus.")
	return web.Redirect("/admin")
}

func UpdateSetting(r *web.Request) *web.Response {
	form, err := r.Validate[SettingForm]()
	if err != nil {
		return web.Fail(err)
	}
	setting, err := model.Query[models.VillageSetting]().Where("key", "=", form.Key).First(r)
	if err != nil {
		return web.Fail(err)
	}
	setting.Value = form.Value
	if err := model.Save(r, &setting); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Pengaturan desa berhasil disimpan.")
	return web.Redirect("/admin")
}
