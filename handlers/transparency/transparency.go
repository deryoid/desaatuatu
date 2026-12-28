package transparency

import (
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

type BansosQuery struct {
	Search string `query:"q"`
}

func Apbdes(r *web.Request) *web.Response {
	years, err := model.Query[models.ApbdesYear]().
		With("items").
		OrderByDesc("year").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Transparency/Apbdes", inertia.Props{
		"years": years,
	})
}

func Pembangunan(r *web.Request) *web.Response {
	projects, err := model.Query[models.DevelopmentProject]().
		OrderByDesc("year").
		OrderByDesc("id").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Transparency/Pembangunan", inertia.Props{
		"projects": projects,
	})
}

func Regulasi(r *web.Request) *web.Response {
	legals, err := model.Query[models.LegalProduct]().
		OrderByDesc("year").
		OrderByDesc("id").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Transparency/Regulasi", inertia.Props{
		"legals": legals,
	})
}

func Bansos(r *web.Request) *web.Response {
	q, _ := r.Query[BansosQuery]()
	query := model.Query[models.SocialAssistanceRecipient]().OrderBy("id")
	if q.Search != "" {
		query = query.Where("recipient_name", "ilike", "%"+q.Search+"%")
	}

	recipients, err := query.Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Transparency/Bansos", inertia.Props{
		"recipients": recipients,
		"search":     q.Search,
	})
}
