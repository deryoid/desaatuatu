package statistics

import (
	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/web"

	"app/models"
)

type FilterQuery struct {
	Tab string `query:"tab"`
}

func Index(r *web.Request) *web.Response {
	q, _ := r.Query[FilterQuery]()
	activeTab := q.Tab
	if activeTab == "" {
		activeTab = "pendidikan_kk"
	}

	allStats, err := model.Query[models.PopulationStatistic]().
		Where("year", "=", 2025).
		OrderBy("sort_order").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Statistics/Index", inertia.Props{
		"stats":     allStats,
		"activeTab": activeTab,
	})
}

func Health(r *web.Request) *web.Response {
	healthStats, err := model.Query[models.HealthStatistic]().
		Where("year", "=", 2025).
		OrderBy("sort_order").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Statistics/Health", inertia.Props{
		"healthStats": healthStats,
	})
}
