package models

import "time"

type VillageSetting struct {
	ID        int64     `json:"id"`
	Key       string    `json:"key"`
	Value     string    `json:"value"`
	GroupName string    `json:"group_name" db:",default"`
	Label     string    `json:"label"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}

type Menu struct {
	ID         int64     `json:"id"`
	ParentID   *int64    `json:"parent_id"`
	Title      string    `json:"title"`
	URL        string    `json:"url"`
	GroupName  string    `json:"group_name" db:",default"`
	SortOrder  int       `json:"sort_order" db:",default"`
	IsActive   bool      `json:"is_active" db:",default"`
	IsExternal bool      `json:"is_external" db:",default"`
	CreatedAt  time.Time `json:"created_at"`
	UpdatedAt  time.Time `json:"updated_at"`

	Children []Menu `json:"children,omitzero" model:"has_many" fk:"parent_id"`
}

type Page struct {
	ID          int64     `json:"id"`
	Title       string    `json:"title"`
	Slug        string    `json:"slug"`
	Category    string    `json:"category" db:",default"`
	Summary     *string   `json:"summary"`
	Content     string    `json:"content"`
	IsPublished bool      `json:"is_published" db:",default"`
	SortOrder   int       `json:"sort_order" db:",default"`
	CreatedAt   time.Time `json:"created_at"`
	UpdatedAt   time.Time `json:"updated_at"`
}
