package models

import "time"

type VillageProfile struct {
	ID             int64     `json:"id"`
	Year           int       `json:"year"`
	CodeKemendagri string    `json:"code_kemendagri"`
	AreaHa         float64   `json:"area_ha"`
	BoundariesJSON string    `json:"boundaries_json"`
	LandUseJSON    string    `json:"land_use_json"`
	ClimateJSON    string    `json:"climate_json"`
	OrbitasiJSON   string    `json:"orbitasi_json"`
	IDMScore       float64   `json:"idm_score" db:",default"`
	IDMStatus      string    `json:"idm_status" db:",default"`
	SDGsScore      float64   `json:"sdgs_score" db:"sdgs_score,default"`
	CreatedAt      time.Time `json:"created_at"`
	UpdatedAt      time.Time `json:"updated_at"`
}

type VillageOfficial struct {
	ID        int64     `json:"id"`
	Name      string    `json:"name"`
	Position  string    `json:"position"`
	UnitType  string    `json:"unit_type" db:",default"`
	Education *string   `json:"education"`
	PhotoURL  *string   `json:"photo_url"`
	SortOrder int       `json:"sort_order" db:",default"`
	IsActive  bool      `json:"is_active" db:",default"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}

type Institution struct {
	ID          int64     `json:"id"`
	Name        string    `json:"name"`
	Slug        string    `json:"slug"`
	ShortName   string    `json:"short_name"`
	MemberCount int       `json:"member_count" db:",default"`
	UnitCount   int       `json:"unit_count" db:",default"`
	Address     *string   `json:"address"`
	LegalBasis  *string   `json:"legal_basis"`
	Description *string   `json:"description"`
	SortOrder   int       `json:"sort_order" db:",default"`
	CreatedAt   time.Time `json:"created_at"`
	UpdatedAt   time.Time `json:"updated_at"`

	Members []InstitutionMember `json:"members,omitzero" model:"has_many"`
}

type InstitutionMember struct {
	ID            int64     `json:"id"`
	InstitutionID int64     `json:"institution_id"`
	Name          string    `json:"name"`
	Role          string    `json:"role"`
	Education     *string   `json:"education"`
	SortOrder     int       `json:"sort_order" db:",default"`
	CreatedAt     time.Time `json:"created_at"`
	UpdatedAt     time.Time `json:"updated_at"`

	Institution *Institution `json:"institution,omitzero" model:"belongs_to"`
}
