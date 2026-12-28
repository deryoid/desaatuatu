package pages

import (
	"net/http"

	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

func Show(r *web.Request) *web.Response {
	slug := r.PathValue("slug")
	page, err := model.Query[models.Page]().
		Where("slug", "=", slug).
		Where("is_published", "=", true).
		First(r)
	if err != nil {
		return web.Abort(http.StatusNotFound)
	}

	related, err := model.Query[models.Page]().
		Where("category", "=", page.Category).
		Where("is_published", "=", true).
		OrderBy("sort_order").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Pages/Show", inertia.Props{
		"page":    page,
		"related": related,
	})
}

func PPID(r *web.Request) *web.Response {
	pages, err := model.Query[models.Page]().
		Where("category", "=", "ppid").
		Where("is_published", "=", true).
		OrderBy("sort_order").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Pages/PPID", inertia.Props{
		"pages": pages,
	})
}
