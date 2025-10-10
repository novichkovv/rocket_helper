package storage

type Engine struct {
	ID               int64  `json:"id"`
	Name             string `json:"name"`
	Length           string `json:"length"`
	Weight           string `json:"weight"`
	Description      string `json:"description"`
	Diameter         string `json:"diameter"`
	Delays           string `json:"delays"`
	PropellantWeight string `json:"propellant_weight"`
	Manufacturer     string `json:"manufacturer"`
	FileName         string `json:"fileName,omitempty"`
}
