package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createVillageCoreTables(ctx context.Context) error {
	if err := schema.Create(ctx, "village_settings", func(table *schema.Blueprint) {
		table.ID()
		table.String("key").Unique()
		table.Text("value")
		table.String("group_name").Default("general")
		table.String("label")
		table.Timestamps()
	}); err != nil {
		return err
	}

	if err := schema.Create(ctx, "menus", func(table *schema.Blueprint) {
		table.ID()
		table.BigInteger("parent_id").Nullable()
		table.String("title")
		table.String("url")
		table.String("group_name").Default("navbar")
		table.Integer("sort_order").Default(0)
		table.Boolean("is_active").Default(true)
		table.Boolean("is_external").Default(false)
		table.Timestamps()

		table.Index("parent_id", "sort_order")
	}); err != nil {
		return err
	}

	return schema.Create(ctx, "pages", func(table *schema.Blueprint) {
		table.ID()
		table.String("title")
		table.String("slug").Unique()
		table.String("category").Default("profil")
		table.Text("summary").Nullable()
		table.Text("content")
		table.Boolean("is_published").Default(true)
		table.Integer("sort_order").Default(0)
		table.Timestamps()

		table.Index("category", "is_published")
	})
}
