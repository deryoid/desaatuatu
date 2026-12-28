package routes

import (
	"net/http"

	"go.laravel.com/auth"
	"go.laravel.com/config"
	"go.laravel.com/routing"
	"go.laravel.com/web"

	"app/handlers/admin"
	"app/handlers/articles"
	authhandler "app/handlers/auth"
	"app/handlers/citizenservices"
	"app/handlers/economy"
	"app/handlers/home"
	"app/handlers/pages"
	"app/handlers/profile"
	"app/handlers/statistics"
	"app/handlers/transparency"
)

func Web(route *routing.Router, cfg *config.Config) {
	route.Get("/", home.Show)

	// Parent menu fallbacks
	route.Get("/profil", func(*web.Request) *web.Response { return web.Redirect("/wilayah") })
	route.Get("/inovasi", func(*web.Request) *web.Response { return web.Redirect("/layanan-mandiri") })
	route.Get("/ekonomi", func(*web.Request) *web.Response { return web.Redirect("/lapak") })
	route.Get("/transparansi", func(*web.Request) *web.Response { return web.Redirect("/apbdes") })

	// Profil & Kelembagaan
	route.Get("/halaman/{slug}", pages.Show)
	route.Get("/ppid", pages.PPID)
	route.Get("/wilayah", profile.Wilayah)
	route.Get("/peta", profile.Peta)
	route.Get("/pemerintah", profile.Pemerintah)
	route.Get("/idm-sdgs", profile.IDMSDGs)
	route.Get("/lembaga", profile.Lembaga)

	// Statistik & Kesehatan
	route.Get("/statistik", statistics.Index)
	route.Get("/kesehatan", statistics.Health)

	// Transparansi & Regulasi
	route.Get("/apbdes", transparency.Apbdes)
	route.Get("/pembangunan", transparency.Pembangunan)
	route.Get("/regulasi", transparency.Regulasi)
	route.Get("/bansos", transparency.Bansos)

	// Berita, Artikel & Galeri
	route.Get("/artikel", articles.Index)
	route.Get("/artikel/{slug}", articles.Show)
	route.Get("/galeri", articles.Galeri)

	// Ekonomi, UMKM & Potensi
	route.Get("/lapak", economy.Lapak)
	route.Get("/bumdes", economy.Bumdes)
	route.Get("/potensi", economy.Potensi)

	// Inovasi & Layanan Warga
	route.Get("/layanan-mandiri", citizenservices.LayananMandiri)
	route.Post("/layanan-mandiri", citizenservices.StoreLayanan)
	route.Get("/pengaduan", citizenservices.Pengaduan)
	route.Post("/pengaduan", citizenservices.StorePengaduan)
	route.Get("/chatbot", citizenservices.Chatbot)
	route.Post("/chatbot/ask", citizenservices.AskChatbot)
	route.Get("/cuaca", citizenservices.Cuaca)

	// Auth & Admin Panel
	route.Get("/login", authhandler.ShowLogin).Name("login")
	route.Post("/login", authhandler.Login)
	route.Post("/logout", authhandler.Logout)

	route.Prefix("/admin").Middleware(auth.Authenticate{}).Group(func(r *routing.Router) {
		r.Get("/", admin.Dashboard)
		r.Post("/artikel", admin.StoreArticle)
		r.Patch("/artikel/{article}", admin.UpdateArticle)
		r.Delete("/artikel/{article}", admin.DestroyArticle)
		r.Patch("/layanan/{request}", admin.UpdateRequestStatus)
		r.Patch("/pengaduan/{complaint}", admin.UpdateComplaintStatus)
		r.Post("/lapak", admin.StoreLapak)
		r.Patch("/lapak/{product}", admin.UpdateLapak)
		r.Patch("/lapak/{product}/toggle", admin.ToggleLapak)
		r.Delete("/lapak/{product}", admin.DestroyLapak)
		r.Patch("/pengaturan", admin.UpdateSetting)

		// Konten, Galeri & Chatbot FAQ
		r.Post("/halaman", admin.StorePage)
		r.Patch("/halaman/{page}", admin.UpdatePage)
		r.Delete("/halaman/{page}", admin.DestroyPage)
		r.Post("/galeri", admin.StoreGallery)
		r.Patch("/galeri/{gallery}", admin.UpdateGallery)
		r.Delete("/galeri/{gallery}", admin.DestroyGallery)
		r.Delete("/galeri/foto/{photo}", admin.DestroyGalleryPhoto)
		r.Post("/faq", admin.StoreFaq)
		r.Patch("/faq/{faq}", admin.UpdateFaq)
		r.Delete("/faq/{faq}", admin.DestroyFaq)

		// Pemerintahan & Statistik
		r.Post("/aparatur", admin.StoreOfficial)
		r.Patch("/aparatur/{official}", admin.UpdateOfficial)
		r.Delete("/aparatur/{official}", admin.DestroyOfficial)
		r.Post("/statistik/penduduk", admin.StorePopulationStat)
		r.Patch("/statistik/penduduk/{stat}", admin.UpdatePopulationStat)
		r.Delete("/statistik/penduduk/{stat}", admin.DestroyPopulationStat)
		r.Post("/statistik/kesehatan", admin.StoreHealthStat)
		r.Patch("/statistik/kesehatan/{stat}", admin.UpdateHealthStat)
		r.Delete("/statistik/kesehatan/{stat}", admin.DestroyHealthStat)

		// Transparansi: APBDes, Pembangunan, Produk Hukum & Bansos
		r.Post("/apbdes", admin.StoreApbdesItem)
		r.Patch("/apbdes/{item}", admin.UpdateApbdesItem)
		r.Delete("/apbdes/{item}", admin.DestroyApbdesItem)
		r.Post("/pembangunan", admin.StoreProject)
		r.Patch("/pembangunan/{project}", admin.UpdateProjectProgress)
		r.Put("/pembangunan/{project}", admin.UpdateProject)
		r.Delete("/pembangunan/{project}", admin.DestroyProject)
		r.Post("/regulasi", admin.StoreLegalProduct)
		r.Patch("/regulasi/{legal}", admin.UpdateLegalProduct)
		r.Delete("/regulasi/{legal}", admin.DestroyLegalProduct)
		r.Post("/bansos", admin.StoreBansos)
		r.Patch("/bansos/{bansos}", admin.UpdateBansos)
		r.Delete("/bansos/{bansos}", admin.DestroyBansos)

		// Manajemen User Admin (khusus role admin)
		r.Post("/users", admin.StoreUser)
		r.Delete("/users/{user}", admin.DestroyUser)
	})

	route.Fallback(func(*web.Request) *web.Response {
		return web.Abort(http.StatusNotFound)
	})
}
