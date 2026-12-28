package models

import "time"

type LapakProduct struct {
	ID          int64     `json:"id"`
	Name        string    `json:"name"`
	Slug        string    `json:"slug"`
	Category    string    `json:"category" db:",default"`
	SellerName  string    `json:"seller_name"`
	SellerPhone string    `json:"seller_phone"`
	Price       int64     `json:"price" db:",default"`
	Unit        string    `json:"unit" db:",default"`
	Description *string   `json:"description"`
	ImageURL    *string   `json:"image_url"`
	IsBumdes    bool      `json:"is_bumdes" db:",default"`
	IsActive    bool      `json:"is_active" db:",default"`
	CreatedAt   time.Time `json:"created_at"`
	UpdatedAt   time.Time `json:"updated_at"`
}

type SocialAssistanceRecipient struct {
	ID            int64     `json:"id"`
	ProgramName   string    `json:"program_name" db:",default"`
	RecipientName string    `json:"recipient_name"`
	MaskedNIK     string    `json:"masked_nik"`
	DusunRT       string    `json:"dusun_rt"`
	Year          int       `json:"year" db:",default"`
	Status        string    `json:"status" db:",default"`
	Amount        int64     `json:"amount" db:",default"`
	CreatedAt     time.Time `json:"created_at"`
	UpdatedAt     time.Time `json:"updated_at"`
}

type CitizenRequest struct {
	ID            int64     `json:"id"`
	TicketCode    string    `json:"ticket_code"`
	LetterType    string    `json:"letter_type"`
	ApplicantName string    `json:"applicant_name"`
	NIKLast4      string    `json:"nik_last4" db:"nik_last4"`
	Phone         string    `json:"phone"`
	Address       string    `json:"address"`
	Purpose       string    `json:"purpose"`
	Status        string    `json:"status" db:",default"`
	AdminNotes    *string   `json:"admin_notes"`
	CreatedAt     time.Time `json:"created_at"`
	UpdatedAt     time.Time `json:"updated_at"`
}

type Complaint struct {
	ID            int64     `json:"id"`
	TicketCode    string    `json:"ticket_code"`
	ReporterName  string    `json:"reporter_name"`
	Phone         string    `json:"phone"`
	Category      string    `json:"category"`
	Title         string    `json:"title"`
	Description   string    `json:"description"`
	Location      *string   `json:"location"`
	Status        string    `json:"status" db:",default"`
	ResponseNotes *string   `json:"response_notes"`
	CreatedAt     time.Time `json:"created_at"`
	UpdatedAt     time.Time `json:"updated_at"`
}

type ChatbotFaq struct {
	ID        int64     `json:"id"`
	Keywords  string    `json:"keywords"`
	Question  string    `json:"question"`
	Answer    string    `json:"answer"`
	Category  string    `json:"category" db:",default"`
	SortOrder int       `json:"sort_order" db:",default"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}
