package models

import "time"

type PopulationStatistic struct {
	ID          int64     `json:"id"`
	Category    string    `json:"category"`
	Label       string    `json:"label"`
	MaleCount   int       `json:"male_count" db:",default"`
	FemaleCount int       `json:"female_count" db:",default"`
	TotalCount  int       `json:"total_count" db:",default"`
	Year        int       `json:"year" db:",default"`
	SortOrder   int       `json:"sort_order" db:",default"`
	CreatedAt   time.Time `json:"created_at"`
	UpdatedAt   time.Time `json:"updated_at"`
}

type HealthStatistic struct {
	ID          int64     `json:"id"`
	Category    string    `json:"category"`
	Label       string    `json:"label"`
	ValueNumber int       `json:"value_number" db:",default"`
	Unit        string    `json:"unit" db:",default"`
	Notes       *string   `json:"notes"`
	Year        int       `json:"year" db:",default"`
	SortOrder   int       `json:"sort_order" db:",default"`
	CreatedAt   time.Time `json:"created_at"`
	UpdatedAt   time.Time `json:"updated_at"`
}

type FacilityPotential struct {
	ID              int64     `json:"id"`
	Category        string    `json:"category"`
	Name            string    `json:"name"`
	Quantity        float64   `json:"quantity" db:",default"`
	Unit            string    `json:"unit" db:",default"`
	Condition       string    `json:"condition" db:",default"`
	OwnerCount      int       `json:"owner_count" db:",default"`
	ProductionValue int64     `json:"production_value" db:",default"`
	Latitude        *float64  `json:"latitude"`
	Longitude       *float64  `json:"longitude"`
	Notes           *string   `json:"notes"`
	CreatedAt       time.Time `json:"created_at"`
	UpdatedAt       time.Time `json:"updated_at"`
}

func (FacilityPotential) TableName() string {
	return "facilities_potentials"
}
