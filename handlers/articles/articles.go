package articles

import (
	"net/http"

	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

type FilterQuery struct {
	Category string `query:"kategori"`
}

func Index(r *web.Request) *web.Response {
	q, _ := r.Query[FilterQuery]()
	query := model.Query[models.Article]().OrderByDesc("published_at")
	if q.Category != "" {
		query = query.Where("category", "=", q.Category)
	}

	items, err := query.Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Articles/Index", inertia.Props{
		"articles": items,
		"category": q.Category,
	})
}

func Show(r *web.Request) *web.Response {
	slug := r.PathValue("slug")
	article, err := model.Query[models.Article]().
		Where("slug", "=", slug).
		First(r)
	if err != nil {
		return web.Abort(http.StatusNotFound)
	}

	recent, err := model.Query[models.Article]().
		Where("id", "!=", article.ID).
		OrderByDesc("published_at").
		Limit(4).
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Articles/Show", inertia.Props{
		"article": article,
		"recent":  recent,
	})
}

func Galeri(r *web.Request) *web.Response {
	galleries, err := model.Query[models.Gallery]().
		With("photos").
		OrderByDesc("id").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Articles/Galeri", inertia.Props{
		"galleries": galleries,
	})
}
