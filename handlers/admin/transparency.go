package admin

import (
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
)

type ApbdesItemForm struct {
	ApbdesYearID   int64  `json:"apbdes_year_id"`
	Type           string `json:"type"`
	Category       string `json:"category"`
	Name           string `json:"name"`
	BudgetAmount   int64  `json:"budget_amount"`
	RealizedAmount int64  `json:"realized_amount"`
}

func (f *ApbdesItemForm) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.ApbdesYearID, rule.Required, model.Exists[models.ApbdesYear]()),
		rule.Field(&f.Type, rule.Required, rule.In("pendapatan", "belanja")),
		rule.Field(&f.Category, rule.Required, rule.Max(120)),
		rule.Field(&f.Name, rule.Required, rule.Max(200)),
		rule.Field(&f.BudgetAmount, rule.Min(0)),
		rule.Field(&f.RealizedAmount, rule.Min(0)),
	)
}

func StoreApbdesItem(r *web.Request) *web.Response {
	form, err := r.Validate[ApbdesItemForm]()
	if err != nil {
		return web.Fail(err)
	}
	item := models.ApbdesItem{
		ApbdesYearID:   form.ApbdesYearID,
		Type:           form.Type,
		Category:       form.Category,
		Name:           form.Name,
		BudgetAmount:   form.BudgetAmount,
		RealizedAmount: form.RealizedAmount,
		SortOrder:      99,
	}
	if err := model.Create(r, &item); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Rincian APBDes berhasil ditambahkan.")
	return web.Redirect("/admin")
}

func UpdateApbdesItem(r *web.Request) *web.Response {
	item, err := model.FromRoute[models.ApbdesItem](r, "item")
	if err != nil {
		return web.Fail(err)
	}
	form, err := r.Validate[ApbdesItemForm]()
	if err != nil {
		return web.Fail(err)
	}
	item.ApbdesYearID = form.ApbdesYearID
	item.Type = form.Type
	item.Category = form.Category
	item.Name = form.Name
	item.BudgetAmount = form.BudgetAmount
	item.RealizedAmount = form.RealizedAmount
	if err := model.Save(r, &item); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Rincian APBDes berhasil diperbarui.")
	return web.Redirect("/admin")
}

func DestroyApbdesItem(r *web.Request) *web.Response {
	item, err := model.FromRoute[models.ApbdesItem](r, "item")
	if err != nil {
		return web.Fail(err)
	}
	if err := model.Delete(r, &item); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Rincian APBDes dihapus.")
	return web.Redirect("/admin")
}

type ProjectForm struct {
	Title         string      `json:"title"`
	Location      string      `json:"location"`
	Year          int         `json:"year"`
	BudgetAmount  int64       `json:"budget_amount"`
	FundingSource string      `json:"funding_source"`
	ProgressPct   int         `json:"progress_pct"`
	Status        string      `json:"status"`
	Image         *web.Upload `json:"image"`
	ImageURL      string      `json:"image_url"`
	RemoveImage   bool        `json:"remove_image"`
}

func (f *ProjectForm) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Title, rule.Required, rule.Max(200)),
		rule.Field(&f.Location, rule.Required, rule.Max(180)),
		rule.Field(&f.Year, rule.Min(2000), rule.Max(2100)),
		rule.Field(&f.BudgetAmount, rule.Min(0)),
		rule.Field(&f.FundingSource, rule.Required, rule.Max(100)),
		rule.Field(&f.ProgressPct, rule.Min(0), rule.Max(100)),
		rule.Field(&f.Status, rule.Required, rule.In("rencana", "berjalan", "selesai")),
		rule.Field(&f.Image, rule.Image, rule.Max(5120)),
		rule.Field(&f.ImageURL, rule.Max(500)),
	)
}

func StoreProject(r *web.Request) *web.Response {
	form, err := r.Validate[ProjectForm]()
	if err != nil {
		return web.Fail(err)
	}
	imageURL, err := resolvePhotoURL(r, form.Image, form.ImageURL, nil, false, "pembangunan")
	if err != nil {
		return web.Fail(err)
	}
	project := models.DevelopmentProject{
		Title:         form.Title,
		Location:      form.Location,
		Year:          form.Year,
		BudgetAmount:  form.BudgetAmount,
		FundingSource: form.FundingSource,
		ProgressPct:   form.ProgressPct,
		Status:        form.Status,
		ImageURL:      imageURL,
	}
	if err := model.Create(r, &project); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Proyek pembangunan berhasil ditambahkan.")
	return web.Redirect("/admin")
}

type ProjectProgressForm struct {
	ProgressPct int    `json:"progress_pct"`
	Status      string `json:"status"`
}

func (f *ProjectProgressForm) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.ProgressPct, rule.Min(0), rule.Max(100)),
		rule.Field(&f.Status, rule.Required, rule.In("rencana", "berjalan", "selesai")),
	)
}

func UpdateProjectProgress(r *web.Request) *web.Response {
	project, err := model.FromRoute[models.DevelopmentProject](r, "project")
	if err != nil {
		return web.Fail(err)
	}
	form, err := r.Validate[ProjectProgressForm]()
	if err != nil {
		return web.Fail(err)
	}
	project.ProgressPct = form.ProgressPct
	project.Status = form.Status
	if err := model.Save(r, &project); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Progres pembangunan diperbarui.")
	return web.Redirect("/admin")
}

func UpdateProject(r *web.Request) *web.Response {
	project, err := model.FromRoute[models.DevelopmentProject](r, "project")
	if err != nil {
		return web.Fail(err)
	}
	form, err := r.Validate[ProjectForm]()
	if err != nil {
		return web.Fail(err)
	}
	imageURL, err := resolvePhotoURL(r, form.Image, form.ImageURL, project.ImageURL, form.RemoveImage, "pembangunan")
	if err != nil {
		return web.Fail(err)
	}
	project.Title = form.Title
	project.Location = form.Location
	project.Year = form.Year
	project.BudgetAmount = form.BudgetAmount
	project.FundingSource = form.FundingSource
	project.ProgressPct = form.ProgressPct
	project.Status = form.Status
	project.ImageURL = imageURL
	if err := model.Save(r, &project); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Data proyek pembangunan diperbarui.")
	return web.Redirect("/admin")
}

func DestroyProject(r *web.Request) *web.Response {
	project, err := model.FromRoute[models.DevelopmentProject](r, "project")
	if err != nil {
		return web.Fail(err)
	}
	deletePublicImage(r, project.ImageURL)
	if err := model.Delete(r, &project); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Proyek pembangunan dihapus.")
	return web.Redirect("/admin")
}

type LegalProductForm struct {
	Title   string `json:"title"`
	Number  string `json:"number"`
	Year    int    `json:"year"`
	Type    string `json:"type"`
	Summary string `json:"summary"`
}

func (f *LegalProductForm) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Title, rule.Required, rule.Max(220)),
		rule.Field(&f.Number, rule.Required, rule.Max(60)),
		rule.Field(&f.Year, rule.Min(2000), rule.Max(2100)),
		rule.Field(&f.Type, rule.Required, rule.In("perdes", "perkades", "sk")),
	)
}

func StoreLegalProduct(r *web.Request) *web.Response {
	form, err := r.Validate[LegalProductForm]()
	if err != nil {
		return web.Fail(err)
	}
	var summary *string
	if form.Summary != "" {
		summary = &form.Summary
	}
	doc := models.LegalProduct{
		Title:   form.Title,
		Number:  form.Number,
		Year:    form.Year,
		Type:    form.Type,
		Summary: summary,
	}
	if err := model.Create(r, &doc); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Produk hukum berhasil ditambahkan.")
	return web.Redirect("/admin")
}

func UpdateLegalProduct(r *web.Request) *web.Response {
	doc, err := model.FromRoute[models.LegalProduct](r, "legal")
	if err != nil {
		return web.Fail(err)
	}
	form, err := r.Validate[LegalProductForm]()
	if err != nil {
		return web.Fail(err)
	}
	var summary *string
	if form.Summary != "" {
		summary = &form.Summary
	}
	doc.Title = form.Title
	doc.Number = form.Number
	doc.Year = form.Year
	doc.Type = form.Type
	doc.Summary = summary
	if err := model.Save(r, &doc); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Produk hukum berhasil diperbarui.")
	return web.Redirect("/admin")
}

func DestroyLegalProduct(r *web.Request) *web.Response {
	doc, err := model.FromRoute[models.LegalProduct](r, "legal")
	if err != nil {
		return web.Fail(err)
	}
	if err := model.Delete(r, &doc); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Produk hukum dihapus.")
	return web.Redirect("/admin")
}

type BansosForm struct {
	ProgramName   string `json:"program_name"`
	RecipientName string `json:"recipient_name"`
	MaskedNIK     string `json:"masked_nik"`
	DusunRT       string `json:"dusun_rt"`
	Year          int    `json:"year"`
	Amount        int64  `json:"amount"`
}

func (f *BansosForm) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.ProgramName, rule.Required, rule.Max(100)),
		rule.Field(&f.RecipientName, rule.Required, rule.Max(150)),
		rule.Field(&f.MaskedNIK, rule.Required, rule.Max(30)),
		rule.Field(&f.DusunRT, rule.Required, rule.Max(60)),
		rule.Field(&f.Year, rule.Min(2000), rule.Max(2100)),
		rule.Field(&f.Amount, rule.Min(0)),
	)
}

func StoreBansos(r *web.Request) *web.Response {
	form, err := r.Validate[BansosForm]()
	if err != nil {
		return web.Fail(err)
	}
	recipient := models.SocialAssistanceRecipient{
		ProgramName:   form.ProgramName,
		RecipientName: form.RecipientName,
		MaskedNIK:     form.MaskedNIK,
		DusunRT:       form.DusunRT,
		Year:          form.Year,
		Status:        "aktif",
		Amount:        form.Amount,
	}
	if err := model.Create(r, &recipient); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Penerima bansos berhasil ditambahkan.")
	return web.Redirect("/admin")
}

func UpdateBansos(r *web.Request) *web.Response {
	recipient, err := model.FromRoute[models.SocialAssistanceRecipient](r, "bansos")
	if err != nil {
		return web.Fail(err)
	}
	form, err := r.Validate[BansosForm]()
	if err != nil {
		return web.Fail(err)
	}
	recipient.ProgramName = form.ProgramName
	recipient.RecipientName = form.RecipientName
	recipient.MaskedNIK = form.MaskedNIK
	recipient.DusunRT = form.DusunRT
	recipient.Year = form.Year
	recipient.Amount = form.Amount
	if err := model.Save(r, &recipient); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Data penerima bansos berhasil diperbarui.")
	return web.Redirect("/admin")
}

func DestroyBansos(r *web.Request) *web.Response {
	recipient, err := model.FromRoute[models.SocialAssistanceRecipient](r, "bansos")
	if err != nil {
		return web.Fail(err)
	}
	if err := model.Delete(r, &recipient); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Data penerima bansos dihapus.")
	return web.Redirect("/admin")
}
