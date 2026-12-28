package migrations

import (
	"context"

	"go.laravel.com/schema"
)

func createEconomyAndCitizenServiceTables(ctx context.Context) error {
	if err := schema.Create(ctx, "lapak_products", func(table *schema.Blueprint) {
		table.ID()
		table.String("name")
		table.String("slug").Unique()
		table.String("category").Default("pertanian")
		table.String("seller_name")
		table.String("seller_phone")
		table.BigInteger("price").Default(0)
		table.String("unit").Default("pcs")
		table.Text("description").Nullable()
		table.String("image_url").Nullable()
		table.Boolean("is_bumdes").Default(false)
		table.Boolean("is_active").Default(true)
		table.Timestamps()

		table.Index("category", "is_active")
	}); err != nil {
		return err
	}

	if err := schema.Create(ctx, "social_assistance_recipients", func(table *schema.Blueprint) {
		table.ID()
		table.String("program_name").Default("BLT-DD")
		table.String("recipient_name")
		table.String("masked_nik")
		table.String("dusun_rt")
		table.Integer("year").Default(2025)
		table.String("status").Default("Tersalurkan")
		table.BigInteger("amount").Default(0)
		table.Timestamps()

		table.Index("program_name", "year")
	}); err != nil {
		return err
	}

	if err := schema.Create(ctx, "citizen_requests", func(table *schema.Blueprint) {
		table.ID()
		table.String("ticket_code").Unique()
		table.String("letter_type")
		table.String("applicant_name")
		table.String("nik_last4")
		table.String("phone")
		table.String("address")
		table.Text("purpose")
		table.String("status").Default("menunggu")
		table.Text("admin_notes").Nullable()
		table.Timestamps()
	}); err != nil {
		return err
	}

	if err := schema.Create(ctx, "complaints", func(table *schema.Blueprint) {
		table.ID()
		table.String("ticket_code").Unique()
		table.String("reporter_name")
		table.String("phone")
		table.String("category")
		table.String("title")
		table.Text("description")
		table.String("location").Nullable()
		table.String("status").Default("baru")
		table.Text("response_notes").Nullable()
		table.Timestamps()
	}); err != nil {
		return err
	}

	return schema.Create(ctx, "chatbot_faqs", func(table *schema.Blueprint) {
		table.ID()
		table.String("keywords")
		table.String("question")
		table.Text("answer")
		table.String("category").Default("umum")
		table.Integer("sort_order").Default(0)
		table.Timestamps()
	})
}
