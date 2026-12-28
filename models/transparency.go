package models

import "time"

type ApbdesYear struct {
	ID                int64     `json:"id"`
	Year              int       `json:"year"`
	TotalIncome       int64     `json:"total_income" db:",default"`
	TotalExpense      int64     `json:"total_expense" db:",default"`
	PbbTarget         int64     `json:"pbb_target" db:",default"`
	PbbRealizationPct float64   `json:"pbb_realization_pct" db:",default"`
	DocumentURL       *string   `json:"document_url"`
	Notes             *string   `json:"notes"`
	CreatedAt         time.Time `json:"created_at"`
	UpdatedAt         time.Time `json:"updated_at"`

	Items []ApbdesItem `json:"items,omitzero" model:"has_many"`
}

type ApbdesItem struct {
	ID             int64     `json:"id"`
	ApbdesYearID   int64     `json:"apbdes_year_id"`
	Type           string    `json:"type"`
	Category       string    `json:"category"`
	Name           string    `json:"name"`
	BudgetAmount   int64     `json:"budget_amount" db:",default"`
	RealizedAmount int64     `json:"realized_amount" db:",default"`
	SortOrder      int       `json:"sort_order" db:",default"`
	CreatedAt      time.Time `json:"created_at"`
	UpdatedAt      time.Time `json:"updated_at"`
}

type DevelopmentProject struct {
	ID            int64     `json:"id"`
	Title         string    `json:"title"`
	Location      string    `json:"location"`
	Year          int       `json:"year" db:",default"`
	BudgetAmount  int64     `json:"budget_amount" db:",default"`
	FundingSource string    `json:"funding_source"`
	ProgressPct   int       `json:"progress_pct" db:",default"`
	Status        string    `json:"status" db:",default"`
	Description   *string   `json:"description"`
	ImageURL      *string   `json:"image_url"`
	CreatedAt     time.Time `json:"created_at"`
	UpdatedAt     time.Time `json:"updated_at"`
}

type LegalProduct struct {
	ID          int64     `json:"id"`
	Title       string    `json:"title"`
	Number      string    `json:"number"`
	Year        int       `json:"year" db:",default"`
	Type        string    `json:"type" db:",default"`
	Summary     *string   `json:"summary"`
	DocumentURL *string   `json:"document_url"`
	CreatedAt   time.Time `json:"created_at"`
	UpdatedAt   time.Time `json:"updated_at"`
}

type Article struct {
	ID          int64      `json:"id"`
	Title       string     `json:"title"`
	Slug        string     `json:"slug"`
	Category    string     `json:"category" db:",default"`
	Excerpt     string     `json:"excerpt"`
	Content     string     `json:"content"`
	ImageURL    *string    `json:"image_url"`
	AuthorName  string     `json:"author_name" db:",default"`
	Views       int        `json:"views" db:",default"`
	IsFeatured  bool       `json:"is_featured" db:",default"`
	PublishedAt *time.Time `json:"published_at"`
	CreatedAt   time.Time  `json:"created_at"`
	UpdatedAt   time.Time  `json:"updated_at"`
}

type Gallery struct {
	ID          int64     `json:"id"`
	Title       string    `json:"title"`
	Slug        string    `json:"slug"`
	Category    string    `json:"category" db:",default"`
	Description *string   `json:"description"`
	CoverURL    *string   `json:"cover_url"`
	EventDate   *string   `json:"event_date"`
	ImageCount  int       `json:"image_count" db:",default"`
	CreatedAt   time.Time `json:"created_at"`
	UpdatedAt   time.Time `json:"updated_at"`

	Photos []GalleryPhoto `json:"photos,omitzero" model:"has_many"`
}

type GalleryPhoto struct {
	ID        int64     `json:"id"`
	GalleryID int64     `json:"gallery_id"`
	ImageURL  string    `json:"image_url"`
	Caption   *string   `json:"caption"`
	SortOrder int       `json:"sort_order" db:",default"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}
