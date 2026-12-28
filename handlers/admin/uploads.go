package admin

import (
	"context"
	"strings"

	"go.laravel.com/storage"
	"go.laravel.com/web"
)

func storePublicImage(r *web.Request, file *web.Upload, folder string) (string, error) {
	path, err := file.Store(r, storage.Use("public"), folder)
	if err != nil {
		return "", err
	}

	return "/storage/" + path, nil
}

func deletePublicImage(ctx context.Context, imageURL *string) {
	if imageURL == nil {
		return
	}
	if !strings.HasPrefix(*imageURL, "/storage/") {
		return
	}
	rel := strings.TrimPrefix(*imageURL, "/storage/")
	if rel != "" {
		_ = storage.Use("public").Delete(ctx, rel)
	}
}

func resolvePhotoURL(
	r *web.Request,
	file *web.Upload,
	textURL string,
	current *string,
	remove bool,
	folder string,
) (*string, error) {
	if file != nil {
		uploaded, err := storePublicImage(r, file, folder)
		if err != nil {
			return nil, err
		}
		if current != nil && *current != uploaded {
			deletePublicImage(r, current)
		}
		return &uploaded, nil
	}

	if remove {
		deletePublicImage(r, current)
		return nil, nil
	}

	if trimmed := strings.TrimSpace(textURL); trimmed != "" {
		if current != nil && *current != trimmed {
			deletePublicImage(r, current)
		}
		return &trimmed, nil
	}

	return current, nil
}
