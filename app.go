package main

import (
	"context"
	"fmt"
)

type Engine struct {
	Name             string `json:"name"`
	Length           string `json:"length"`
	Weight           string `json:"weight"`
	Description      string `json:"description"`
	Diameter         string `json:"diameter"`
	Delays           string `json:"delays"`
	PropellantWeight string `json:"propellant_weight"`
	Manufacturer     string `json:"manufacturer"`
}
type App struct {
	ctx context.Context
}

func NewApp() *App {
	return &App{}
}
func (a *App) startup(ctx context.Context) {
	a.ctx = ctx
}
func (a *App) Greet(name string) string {
	return fmt.Sprintf("Mr %s, thank you for going fuck yourself 🖕", name)
}
func (a *App) SaveEngine(engine Engine) (string, error) {
	fmt.Printf("Received engine: %+v\n", engine)
	// here you could save to file, DB, or return generated CSV path
	return "Engine saved successfully!", nil
}
