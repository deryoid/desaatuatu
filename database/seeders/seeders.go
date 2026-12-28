package seeders

import (
	"context"

	laravel "go.laravel.com"
	"go.laravel.com/hash"
	"go.laravel.com/model"

	"app/models"
)

var All = []laravel.Seeder{
	{Name: "database", Run: database},
}

func database(ctx context.Context) error {
	existing, err := model.Query[models.VillageSetting]().Count(ctx)
	if err != nil {
		return err
	}
	if existing > 0 {
		return nil
	}

	hashedAdmin, err := hash.Make(ctx, "Dery1234")
	if err != nil {
		return err
	}

	admin := models.User{
		Name:     "admin",
		Email:    "admin@desaatuatu.com",
		Password: hashedAdmin,
	}
	if err := model.Create(ctx, &admin); err != nil {
		return err
	}

	hashedDesa, err := hash.Make(ctx, "DesaAtuAtu")
	if err != nil {
		return err
	}

	adminDesa := models.User{
		Name:     "admindesaatuatu",
		Email:    "admindesaatuatu@desaatuatu.com",
		Password: hashedDesa,
	}
	if err := model.Create(ctx, &adminDesa); err != nil {
		return err
	}

	if err := seedCore(ctx); err != nil {
		return err
	}
	if err := seedGovernance(ctx); err != nil {
		return err
	}
	if err := seedStatistics(ctx); err != nil {
		return err
	}

	return seedTransparencyAndEconomy(ctx)
}

func ptr(s string) *string {
	return &s
}

func fptr(f float64) *float64 {
	return &f
}
