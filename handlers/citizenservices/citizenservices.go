package citizenservices

import (
	"fmt"
	"strings"
	"time"

	"go.laravel.com/inertia"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
)

type LayananForm struct {
	LetterType    string `json:"letter_type"`
	ApplicantName string `json:"applicant_name"`
	NIKLast4      string `json:"nik_last4"`
	Phone         string `json:"phone"`
	Address       string `json:"address"`
	Purpose       string `json:"purpose"`
}

func (f *LayananForm) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.LetterType, rule.Required),
		rule.Field(&f.ApplicantName, rule.Required, rule.Max(120)),
		rule.Field(&f.NIKLast4, rule.Required, rule.Max(4)),
		rule.Field(&f.Phone, rule.Required, rule.Max(20)),
		rule.Field(&f.Address, rule.Required, rule.Max(255)),
		rule.Field(&f.Purpose, rule.Required, rule.Max(500)),
	)
}

type PengaduanForm struct {
	ReporterName string `json:"reporter_name"`
	Phone        string `json:"phone"`
	Category     string `json:"category"`
	Title        string `json:"title"`
	Description  string `json:"description"`
	Location     string `json:"location"`
}

func (f *PengaduanForm) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.ReporterName, rule.Required, rule.Max(120)),
		rule.Field(&f.Phone, rule.Required, rule.Max(20)),
		rule.Field(&f.Category, rule.Required),
		rule.Field(&f.Title, rule.Required, rule.Max(180)),
		rule.Field(&f.Description, rule.Required),
		rule.Field(&f.Location, rule.Max(255)),
	)
}

type TicketQuery struct {
	Ticket string `query:"tiket"`
}

type ChatbotForm struct {
	Question string `json:"question"`
}

func (f *ChatbotForm) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Question, rule.Required, rule.Max(500)),
	)
}

func LayananMandiri(r *web.Request) *web.Response {
	q, _ := r.Query[TicketQuery]()
	var tracked *models.CitizenRequest
	if q.Ticket != "" {
		found, err := model.Query[models.CitizenRequest]().
			Where("ticket_code", "=", strings.ToUpper(strings.TrimSpace(q.Ticket))).
			First(r)
		if err == nil {
			tracked = &found
		}
	}

	recentCount, err := model.Query[models.CitizenRequest]().Count(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Services/LayananMandiri", inertia.Props{
		"tracked":     tracked,
		"ticketQuery": q.Ticket,
		"totalCount":  recentCount,
	})
}

func StoreLayanan(r *web.Request) *web.Response {
	form, err := r.Validate[LayananForm]()
	if err != nil {
		return web.Fail(err)
	}

	ticket := fmt.Sprintf("SRT-%d", time.Now().Unix()%1000000)
	req := models.CitizenRequest{
		TicketCode:    ticket,
		LetterType:    form.LetterType,
		ApplicantName: form.ApplicantName,
		NIKLast4:      form.NIKLast4,
		Phone:         form.Phone,
		Address:       form.Address,
		Purpose:       form.Purpose,
		Status:        "menunggu",
	}
	if err := model.Create(r, &req); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Permohonan surat berhasil dikirim! Kode tiket Anda: "+ticket)
	return web.Redirect("/layanan-mandiri?tiket=" + ticket)
}

func Pengaduan(r *web.Request) *web.Response {
	complaints, err := model.Query[models.Complaint]().
		OrderByDesc("id").
		Limit(10).
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Services/Pengaduan", inertia.Props{
		"complaints": complaints,
	})
}

func StorePengaduan(r *web.Request) *web.Response {
	form, err := r.Validate[PengaduanForm]()
	if err != nil {
		return web.Fail(err)
	}

	ticket := fmt.Sprintf("LPR-%d", time.Now().Unix()%1000000)
	var loc *string
	if form.Location != "" {
		loc = &form.Location
	}

	complaint := models.Complaint{
		TicketCode:   ticket,
		ReporterName: form.ReporterName,
		Phone:        form.Phone,
		Category:     form.Category,
		Title:        form.Title,
		Description:  form.Description,
		Location:     loc,
		Status:       "baru",
	}
	if err := model.Create(r, &complaint); err != nil {
		return web.Fail(err)
	}

	inertia.Flash(r, "toast", "Laporan Anda berhasil tercatat! Kode tiket: "+ticket)
	return web.Redirect("/pengaduan")
}

func Chatbot(r *web.Request) *web.Response {
	faqs, err := model.Query[models.ChatbotFaq]().
		OrderBy("sort_order").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Services/Chatbot", inertia.Props{
		"faqs": faqs,
	})
}

func AskChatbot(r *web.Request) *web.Response {
	form, err := r.Validate[ChatbotForm]()
	if err != nil {
		return web.Fail(err)
	}

	faqs, err := model.Query[models.ChatbotFaq]().
		OrderBy("sort_order").
		Get(r)
	if err != nil {
		return web.Fail(err)
	}

	q := strings.ToLower(strings.TrimSpace(form.Question))
	answer := "Maaf, saya belum menemukan jawaban spesifik untuk pertanyaan tersebut. Silakan hubungi Kantor Desa Atu-Atu di Jl. Kolonel Soepirman RT 003 RW 001 atau sampaikan melalui menu Ruang Lapor."

	bestScore := 0
	for _, faq := range faqs {
		score := 0
		for _, kw := range strings.Split(faq.Keywords, ",") {
			k := strings.TrimSpace(strings.ToLower(kw))
			if k != "" && strings.Contains(q, k) {
				score++
			}
		}
		if score > bestScore {
			bestScore = score
			answer = faq.Answer
		}
	}

	return web.JSON(map[string]any{
		"answer": answer,
	})
}

func Cuaca(r *web.Request) *web.Response {
	profile, err := model.Query[models.VillageProfile]().
		OrderByDesc("year").
		First(r)
	if err != nil {
		return web.Fail(err)
	}

	return inertia.Render("Services/Cuaca", inertia.Props{
		"profile": profile,
	})
}
