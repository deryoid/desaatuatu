package economy

import (
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

type LapakQuery struct {
	Category string `query:"kategori"`
}

func Lapak(r *web.Request) *web.Response {
	q, _ := r.Query[LapakQuery]()
	query := model.Query[models.LapakProduct]().
		Where("is_active", "=", true).
		OrderBy("id")
	if q.Category != "" {
		query = query.Where("category", "=", q.Category)
	}

	products, err := query.Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Economy/Lapak", inertia.Props{
		"products": products,
		"category": q.Category,
	})
}

func Bumdes(r *web.Request) *web.Response {
	bumdes, err := model.Query[models.Institution]().
		Where("slug", "=", "bumdes").
		First(r)
	if err != nil {
		return web.Fail(err)
	}

	products, err := model.Query[models.LapakProduct]().
		Where("is_bumdes", "=", true).
		Where("is_active", "=", true).
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Economy/Bumdes", inertia.Props{
		"bumdes":   bumdes,
		"products": products,
	})
}

func Potensi(r *web.Request) *web.Response {
	potentials, err := model.Query[models.FacilityPotential]().
		OrderBy("category").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Economy/Potensi", inertia.Props{
		"potentials": potentials,
	})
}
