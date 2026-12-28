package profile

import (
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

func Wilayah(r *web.Request) *web.Response {
	profile, err := model.Query[models.VillageProfile]().
		OrderByDesc("year").
		First(r)
	if err != nil {
		return web.Fail(err)
	}

	facilities, err := model.Query[models.FacilityPotential]().
		OrderBy("category").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Profile/Wilayah", inertia.Props{
		"profile":    profile,
		"facilities": facilities,
	})
}

func Peta(r *web.Request) *web.Response {
	profile, err := model.Query[models.VillageProfile]().
		OrderByDesc("year").
		First(r)
	if err != nil {
		return web.Fail(err)
	}

	facilities, err := model.Query[models.FacilityPotential]().
		WhereNotNull("latitude").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Profile/Peta", inertia.Props{
		"profile":    profile,
		"facilities": facilities,
	})
}

func Pemerintah(r *web.Request) *web.Response {
	pemdes, err := model.Query[models.VillageOfficial]().
		Where("unit_type", "=", "pemdes").
		Where("is_active", "=", true).
		OrderBy("sort_order").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	bpd, err := model.Query[models.VillageOfficial]().
		Where("unit_type", "=", "bpd").
		Where("is_active", "=", true).
		OrderBy("sort_order").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Profile/Pemerintah", inertia.Props{
		"pemdes": pemdes,
		"bpd":    bpd,
	})
}

func IDMSDGs(r *web.Request) *web.Response {
	profile, err := model.Query[models.VillageProfile]().
		OrderByDesc("year").
		First(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Profile/IDMSDGs", inertia.Props{
		"profile": profile,
	})
}

func Lembaga(r *web.Request) *web.Response {
	institutions, err := model.Query[models.Institution]().
		With("members").
		OrderBy("sort_order").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Profile/Lembaga", inertia.Props{
		"institutions": institutions,
	})
}
