package migrations

import "go.laravel.com/db"

var All = []db.Migration{
	{Name: "0001_01_01_000000_create_users_table", Run: createUsersTable},
	{Name: "0001_01_01_000001_create_cache_table", Run: createCacheTable},
	{Name: "0001_01_01_000002_create_jobs_table", Run: createJobsTable},
	{Name: "2026_12_07_000001_create_village_core_tables", Run: createVillageCoreTables},
	{Name: "2026_12_07_000002_create_governance_and_institution_tables", Run: createGovernanceAndInstitutionTables},
	{Name: "2026_12_07_000003_create_statistics_and_potentials_tables", Run: createStatisticsAndPotentialsTables},
	{Name: "2026_12_07_000004_create_transparency_and_content_tables", Run: createTransparencyAndContentTables},
	{Name: "2026_12_07_000005_create_economy_and_citizen_service_tables", Run: createEconomyAndCitizenServiceTables},
	{Name: "2026_12_08_000001_create_gallery_photos_table", Run: createGalleryPhotosTable},
}
