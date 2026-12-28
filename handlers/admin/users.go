package admin

import (
	"net/http"

	"go.laravel.com/hash"
	"go.laravel.com/model"
	"go.laravel.com/validation"
	"go.laravel.com/validation/rule"
	"go.laravel.com/web"

	"app/models"
)

type UserForm struct {
	Name     string `json:"name"`
	Email    string `json:"email" transform:"lowercase"`
	Password string `json:"password"`
}

func (f *UserForm) Rules() validation.Rules {
	return validation.For(f,
		rule.Field(&f.Name, rule.Required, rule.Min(3), rule.Max(100)),
		rule.Field(&f.Email, rule.Required, rule.Email),
		rule.Field(&f.Password, rule.Required, rule.Min(6), rule.Max(100)),
	)
}

func StoreUser(r *web.Request) *web.Response {
	currentUser := models.CurrentUser(r)
	if currentUser == nil || currentUser.Name != "admin" {
		return web.Abort(http.StatusForbidden)
	}

	form, err := r.Validate[UserForm]()
	if err != nil {
		return web.Fail(err)
	}

	hashed, err := hash.Make(r, form.Password)
	if err != nil {
		return web.Fail(err)
	}

	user := models.User{
		Name:     form.Name,
		Email:    form.Email,
		Password: hashed,
	}
	if err := model.Create(r, &user); err != nil {
		return web.Fail(err)
	}

	return web.Back().With("success", "Akun admin baru berhasil ditambahkan.")
}

func DestroyUser(r *web.Request) *web.Response {
	currentUser := models.CurrentUser(r)
	if currentUser == nil || currentUser.Name != "admin" {
		return web.Abort(http.StatusForbidden)
	}

	target, err := model.FromRoute[models.User](r, "user")
	if err != nil {
		return web.Fail(err)
	}

	if target.Name == "admin" || target.Email == "admin@desaatuatu.com" {
		return web.Back().With("error", "Akun super admin utama tidak dapat dihapus.")
	}

	if err := model.Delete(r, &target); err != nil {
		return web.Fail(err)
	}

	return web.Back().With("success", "Akun admin berhasil dihapus.")
}
