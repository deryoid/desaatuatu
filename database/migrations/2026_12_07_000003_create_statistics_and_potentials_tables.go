package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createStatisticsAndPotentialsTables(ctx context.Context) error {
	if err := schema.Create(ctx, "population_statistics", func(table *schema.Blueprint) {
		table.ID()
		table.String("category")
		table.String("label")
		table.Integer("male_count").Default(0)
		table.Integer("female_count").Default(0)
		table.Integer("total_count").Default(0)
		table.Integer("year").Default(2025)
		table.Integer("sort_order").Default(0)
		table.Timestamps()

		table.Index("category", "year")
	}); err != nil {
		return err
	}

	if err := schema.Create(ctx, "health_statistics", func(table *schema.Blueprint) {
		table.ID()
		table.String("category")
		table.String("label")
		table.Integer("value_number").Default(0)
		table.String("unit").Default("orang")
		table.String("notes").Nullable()
		table.Integer("year").Default(2025)
		table.Integer("sort_order").Default(0)
		table.Timestamps()

		table.Index("category", "year")
	}); err != nil {
		return err
	}

	return schema.Create(ctx, "facilities_potentials", func(table *schema.Blueprint) {
		table.ID()
		table.String("category")
		table.String("name")
		table.Float("quantity").Default(0)
		table.String("unit").Default("unit")
		table.String("condition").Default("Baik")
		table.Integer("owner_count").Default(0)
		table.BigInteger("production_value").Default(0)
		table.Float("latitude").Nullable()
		table.Float("longitude").Nullable()
		table.Text("notes").Nullable()
		table.Timestamps()

		table.Index("category")
	})
}
