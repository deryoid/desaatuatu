package admin

import (
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
)

type OfficialForm struct {
	Name        string      `json:"name"`
	Position    string      `json:"position"`
	UnitType    string      `json:"unit_type"`
	Education   string      `json:"education"`
	Photo       *web.Upload `json:"photo"`
	PhotoURL    string      `json:"photo_url"`
	RemovePhoto bool        `json:"remove_photo"`
}

func (f *OfficialForm) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Name, rule.Required, rule.Max(150)),
		rule.Field(&f.Position, rule.Required, rule.Max(150)),
		rule.Field(&f.UnitType, rule.Required, rule.In("pemdes", "kadus", "staf", "bpd")),
		rule.Field(&f.Education, rule.Max(60)),
		rule.Field(&f.Photo, rule.Image, rule.Max(5120)),
		rule.Field(&f.PhotoURL, rule.Max(500)),
	)
}

func StoreOfficial(r *web.Request) *web.Response {
	form, err := r.Validate[OfficialForm]()
	if err != nil {
		return web.Fail(err)
	}
	photo, err := resolvePhotoURL(r, form.Photo, form.PhotoURL, nil, false, "aparatur")
	if err != nil {
		return web.Fail(err)
	}
	var edu *string
	if form.Education != "" {
		edu = &form.Education
	}
	official := models.VillageOfficial{
		Name:      form.Name,
		Position:  form.Position,
		UnitType:  form.UnitType,
		Education: edu,
		PhotoURL:  photo,
		SortOrder: 99,
		IsActive:  true,
	}
	if err := model.Create(r, &official); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Data aparatur desa berhasil ditambahkan.")
	return web.Redirect("/admin")
}

func UpdateOfficial(r *web.Request) *web.Response {
	official, err := model.FromRoute[models.VillageOfficial](r, "official")
	if err != nil {
		return web.Fail(err)
	}
	form, err := r.Validate[OfficialForm]()
	if err != nil {
		return web.Fail(err)
	}
	photo, err := resolvePhotoURL(r, form.Photo, form.PhotoURL, official.PhotoURL, form.RemovePhoto, "aparatur")
	if err != nil {
		return web.Fail(err)
	}
	var edu *string
	if form.Education != "" {
		edu = &form.Education
	}
	official.Name = form.Name
	official.Position = form.Position
	official.UnitType = form.UnitType
	official.Education = edu
	official.PhotoURL = photo
	if err := model.Save(r, &official); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Data aparatur desa berhasil diperbarui.")
	return web.Redirect("/admin")
}

func DestroyOfficial(r *web.Request) *web.Response {
	official, err := model.FromRoute[models.VillageOfficial](r, "official")
	if err != nil {
		return web.Fail(err)
	}
	deletePublicImage(r, official.PhotoURL)
	if err := model.Delete(r, &official); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Data aparatur desa dihapus.")
	return web.Redirect("/admin")
}

type PopulationStatForm struct {
	Category    string `json:"category"`
	Label       string `json:"label"`
	MaleCount   int    `json:"male_count"`
	FemaleCount int    `json:"female_count"`
	Year        int    `json:"year"`
}

func (f *PopulationStatForm) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Category, rule.Required, rule.Max(60)),
		rule.Field(&f.Label, rule.Required, rule.Max(150)),
		rule.Field(&f.MaleCount, rule.Min(0)),
		rule.Field(&f.FemaleCount, rule.Min(0)),
		rule.Field(&f.Year, rule.Min(2000), rule.Max(2100)),
	)
}

func StorePopulationStat(r *web.Request) *web.Response {
	form, err := r.Validate[PopulationStatForm]()
	if err != nil {
		return web.Fail(err)
	}
	stat := models.PopulationStatistic{
		Category:    form.Category,
		Label:       form.Label,
		MaleCount:   form.MaleCount,
		FemaleCount: form.FemaleCount,
		TotalCount:  form.MaleCount + form.FemaleCount,
		Year:        form.Year,
		SortOrder:   99,
	}
	if err := model.Create(r, &stat); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Data statistik kependudukan ditambahkan.")
	return web.Redirect("/admin")
}

func UpdatePopulationStat(r *web.Request) *web.Response {
	stat, err := model.FromRoute[models.PopulationStatistic](r, "stat")
	if err != nil {
		return web.Fail(err)
	}
	form, err := r.Validate[PopulationStatForm]()
	if err != nil {
		return web.Fail(err)
	}
	stat.Category = form.Category
	stat.Label = form.Label
	stat.MaleCount = form.MaleCount
	stat.FemaleCount = form.FemaleCount
	stat.TotalCount = form.MaleCount + form.FemaleCount
	stat.Year = form.Year
	if err := model.Save(r, &stat); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Data statistik kependudukan diperbarui.")
	return web.Redirect("/admin")
}

func DestroyPopulationStat(r *web.Request) *web.Response {
	stat, err := model.FromRoute[models.PopulationStatistic](r, "stat")
	if err != nil {
		return web.Fail(err)
	}
	if err := model.Delete(r, &stat); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Data statistik kependudukan dihapus.")
	return web.Redirect("/admin")
}

type HealthStatForm struct {
	Category    string `json:"category"`
	Label       string `json:"label"`
	ValueNumber int    `json:"value_number"`
	Unit        string `json:"unit"`
	Year        int    `json:"year"`
}

func (f *HealthStatForm) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Category, rule.Required, rule.Max(60)),
		rule.Field(&f.Label, rule.Required, rule.Max(150)),
		rule.Field(&f.ValueNumber, rule.Min(0)),
		rule.Field(&f.Unit, rule.Required, rule.Max(40)),
		rule.Field(&f.Year, rule.Min(2000), rule.Max(2100)),
	)
}

func StoreHealthStat(r *web.Request) *web.Response {
	form, err := r.Validate[HealthStatForm]()
	if err != nil {
		return web.Fail(err)
	}
	stat := models.HealthStatistic{
		Category:    form.Category,
		Label:       form.Label,
		ValueNumber: form.ValueNumber,
		Unit:        form.Unit,
		Year:        form.Year,
		SortOrder:   99,
	}
	if err := model.Create(r, &stat); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Data statistik kesehatan ditambahkan.")
	return web.Redirect("/admin")
}

func UpdateHealthStat(r *web.Request) *web.Response {
	stat, err := model.FromRoute[models.HealthStatistic](r, "stat")
	if err != nil {
		return web.Fail(err)
	}
	form, err := r.Validate[HealthStatForm]()
	if err != nil {
		return web.Fail(err)
	}
	stat.Category = form.Category
	stat.Label = form.Label
	stat.ValueNumber = form.ValueNumber
	stat.Unit = form.Unit
	stat.Year = form.Year
	if err := model.Save(r, &stat); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Data statistik kesehatan diperbarui.")
	return web.Redirect("/admin")
}

func DestroyHealthStat(r *web.Request) *web.Response {
	stat, err := model.FromRoute[models.HealthStatistic](r, "stat")
	if err != nil {
		return web.Fail(err)
	}
	if err := model.Delete(r, &stat); err != nil {
		return web.Fail(err)
	}
	inertia.Flash(r, "toast", "Data statistik kesehatan dihapus.")
	return web.Redirect("/admin")
}
