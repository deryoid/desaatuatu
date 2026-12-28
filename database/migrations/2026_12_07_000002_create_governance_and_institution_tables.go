package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createGovernanceAndInstitutionTables(ctx context.Context) error {
	if err := schema.Create(ctx, "village_profiles", func(table *schema.Blueprint) {
		table.ID()
		table.Integer("year").Unique()
		table.String("code_kemendagri")
		table.Float("area_ha")
		table.Text("boundaries_json")
		table.Text("land_use_json")
		table.Text("climate_json")
		table.Text("orbitasi_json")
		table.Float("idm_score").Default(0)
		table.String("idm_status").Default("Mandiri")
		table.Float("sdgs_score").Default(0)
		table.Timestamps()
	}); err != nil {
		return err
	}

	if err := schema.Create(ctx, "village_officials", func(table *schema.Blueprint) {
		table.ID()
		table.String("name")
		table.String("position")
		table.String("unit_type").Default("pemdes")
		table.String("education").Nullable()
		table.String("photo_url").Nullable()
		table.Integer("sort_order").Default(0)
		table.Boolean("is_active").Default(true)
		table.Timestamps()

		table.Index("unit_type", "sort_order")
	}); err != nil {
		return err
	}

	if err := schema.Create(ctx, "institutions", func(table *schema.Blueprint) {
		table.ID()
		table.String("name")
		table.String("slug").Unique()
		table.String("short_name")
		table.Integer("member_count").Default(0)
		table.Integer("unit_count").Default(1)
		table.String("address").Nullable()
		table.String("legal_basis").Nullable()
		table.Text("description").Nullable()
		table.Integer("sort_order").Default(0)
		table.Timestamps()
	}); err != nil {
		return err
	}

	return schema.Create(ctx, "institution_members", func(table *schema.Blueprint) {
		table.ID()
		table.ForeignID("institution_id").Constrained().CascadeOnDelete()
		table.String("name")
		table.String("role")
		table.String("education").Nullable()
		table.Integer("sort_order").Default(0)
		table.Timestamps()
	})
}
