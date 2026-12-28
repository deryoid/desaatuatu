package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createTransparencyAndContentTables(ctx context.Context) error {
	if err := schema.Create(ctx, "apbdes_years", func(table *schema.Blueprint) {
		table.ID()
		table.Integer("year").Unique()
		table.BigInteger("total_income").Default(0)
		table.BigInteger("total_expense").Default(0)
		table.BigInteger("pbb_target").Default(0)
		table.Float("pbb_realization_pct").Default(0)
		table.String("document_url").Nullable()
		table.Text("notes").Nullable()
		table.Timestamps()
	}); err != nil {
		return err
	}

	if err := schema.Create(ctx, "apbdes_items", func(table *schema.Blueprint) {
		table.ID()
		table.ForeignID("apbdes_year_id").Constrained().CascadeOnDelete()
		table.String("type")
		table.String("category")
		table.String("name")
		table.BigInteger("budget_amount").Default(0)
		table.BigInteger("realized_amount").Default(0)
		table.Integer("sort_order").Default(0)
		table.Timestamps()

		table.Index("apbdes_year_id", "type")
	}); err != nil {
		return err
	}

	if err := schema.Create(ctx, "development_projects", func(table *schema.Blueprint) {
		table.ID()
		table.String("title")
		table.String("location")
		table.Integer("year").Default(2025)
		table.BigInteger("budget_amount").Default(0)
		table.String("funding_source")
		table.Integer("progress_pct").Default(0)
		table.String("status").Default("berjalan")
		table.Text("description").Nullable()
		table.String("image_url").Nullable()
		table.Timestamps()
	}); err != nil {
		return err
	}

	if err := schema.Create(ctx, "legal_products", func(table *schema.Blueprint) {
		table.ID()
		table.String("title")
		table.String("number")
		table.Integer("year").Default(2025)
		table.String("type").Default("perdes")
		table.Text("summary").Nullable()
		table.String("document_url").Nullable()
		table.Timestamps()
	}); err != nil {
		return err
	}

	if err := schema.Create(ctx, "articles", func(table *schema.Blueprint) {
		table.ID()
		table.String("title")
		table.String("slug").Unique()
		table.String("category").Default("berita-desa")
		table.Text("excerpt")
		table.Text("content")
		table.String("image_url").Nullable()
		table.String("author_name").Default("Admin Desa Atu-Atu")
		table.Integer("views").Default(0)
		table.Boolean("is_featured").Default(false)
		table.Timestamp("published_at").Nullable()
		table.Timestamps()

		table.Index("category", "published_at")
	}); err != nil {
		return err
	}

	return schema.Create(ctx, "galleries", func(table *schema.Blueprint) {
		table.ID()
		table.String("title")
		table.String("slug").Unique()
		table.String("category").Default("kegiatan")
		table.Text("description").Nullable()
		table.String("cover_url").Nullable()
		table.String("event_date").Nullable()
		table.Integer("image_count").Default(1)
		table.Timestamps()
	})
}
