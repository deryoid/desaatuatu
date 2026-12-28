package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createGalleryPhotosTable(ctx context.Context) error {
	return schema.Create(ctx, "gallery_photos", func(table *schema.Blueprint) {
		table.ID()
		table.ForeignID("gallery_id").Constrained().CascadeOnDelete()
		table.String("image_url")
		table.String("caption").Nullable()
		table.Integer("sort_order").Default(0)
		table.Timestamps()

		table.Index("gallery_id", "sort_order")
	})
}
