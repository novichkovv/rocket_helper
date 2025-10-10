package main

import (
	"context"
	"frontend/storage"
	"os"

	"github.com/wailsapp/wails/v2/pkg/runtime"
)

type App struct {
	ctx     context.Context
	storage *storage.Storage
}

func NewApp() *App {
	return &App{}
}
func (a *App) startup(ctx context.Context) {
	a.ctx = ctx
	store, err := storage.NewStorage("RocketHelper")
	if err != nil {
		panic(err)
	}
	a.storage = store
}

func (a *App) SaveEngine(e storage.Engine) (string, error) {
	_, err := a.storage.SaveEngine(&e)
	if err != nil {
		return "", err
	}
	return "Engine saved!", nil
}

func (a *App) UpdateEngine(id int, e storage.Engine) (string, error) {
	_, err := a.storage.UpdateEngine(id, &e)
	if err != nil {
		return "", err
	}
	return "Engine updated!", nil
}

func (a *App) ListEngines() ([]storage.Engine, error) {
	return a.storage.ListEngines()
}

func (a *App) DeleteEngine(id int) ([]storage.Engine, error) {
	return a.storage.DeleteEngine(id)
}

func (a *App) GetDBPath() string {
	return a.storage.DBPath()
}

func (a *App) GetEngine(id int) (*storage.Engine, error) {
	return a.storage.GetEngine(id)
}

func (a *App) GenerateDownloadEngineFile(id int) (string, error) {
	return a.storage.GenerateDownloadEngineFile(id)
}

func (a *App) SaveFileFromString(content string, defaultFilename string) (string, error) {
	filePath, err := runtime.SaveFileDialog(a.ctx, runtime.SaveDialogOptions{
		DefaultFilename: defaultFilename + ".eng",
		Title:           "Save File",
	})
	if err != nil {
		return "", err
	}
	if filePath == "" {
		return "", nil
	}

	err = os.WriteFile(filePath, []byte(content), 0644)
	if err != nil {
		return "", err
	}
	return filePath, nil
}
