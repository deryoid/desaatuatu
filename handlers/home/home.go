package home

import (
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

func Show(r *web.Request) *web.Response {
	articles, err := model.Query[models.Article]().
		OrderByDesc("published_at").
		Limit(6).
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	officials, err := model.Query[models.VillageOfficial]().
		Where("unit_type", "=", "pemdes").
		Where("is_active", "=", true).
		OrderBy("sort_order").
		Limit(8).
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	apbdes, err := model.Query[models.ApbdesYear]().
		With("items").
		OrderByDesc("year").
		First(r)
	if err != nil {
		return web.Fail(err)
	}

	products, err := model.Query[models.LapakProduct]().
		Where("is_active", "=", true).
		OrderBy("id").
		Limit(4).
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	galleries, err := model.Query[models.Gallery]().
		With("photos").
		OrderByDesc("id").
		Limit(6).
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	projects, err := model.Query[models.DevelopmentProject]().
		OrderByDesc("id").
		Limit(4).
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	profile, err := model.Query[models.VillageProfile]().
		OrderByDesc("year").
		First(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Home", inertia.Props{
		"articles":  articles,
		"officials": officials,
		"apbdes":    apbdes,
		"products":  products,
		"galleries": galleries,
		"projects":  projects,
		"profile":   profile,
	})
}
