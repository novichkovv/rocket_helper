package storage

import (
	"database/sql"
	"fmt"
	"log"
	"os"
	"path/filepath"
	"strings"

	_ "modernc.org/sqlite"
)

type Storage struct {
	db     *sql.DB
	dbPath string
}

func NewStorage(appName string) (*Storage, error) {
	configDir, err := os.UserConfigDir()
	if err != nil {
		return nil, err
	}
	appDir := filepath.Join(configDir, appName)
	if err := os.MkdirAll(appDir, 0755); err != nil {
		return nil, err
	}

	dbPath := filepath.Join(appDir, "engines.db")
	log.Println(dbPath + " dbpath")
	db, err := sql.Open("sqlite", dbPath)
	if err != nil {
		return nil, err
	}

	s := &Storage{db: db, dbPath: dbPath}
	if err := s.migrate(); err != nil {
		return nil, err
	}

	return s, nil
}

func (s *Storage) DBPath() string {
	return s.dbPath
}

func (s *Storage) migrate() error {
	query := `
	CREATE TABLE IF NOT EXISTS engines (
		id INTEGER PRIMARY KEY AUTOINCREMENT,
		name TEXT NOT NULL,
		length TEXT NOT NULL,
		weight TEXT NOT NULL,
		description TEXT,
		diameter TEXT NOT NULL,
		delays TEXT NOT NULL,
		propellant_weight TEXT NOT NULL,
		manufacturer TEXT NOT NULL,
		file_name TEXT
	);`
	_, err := s.db.Exec(query)
	return err
}

func (s *Storage) SaveEngine(e *Engine) (int64, error) {
	res, err := s.db.Exec(`
		INSERT INTO engines (name, length, weight, description, diameter, delays, propellant_weight, manufacturer, file_name)
		VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
	`, e.Name, e.Length, e.Weight, e.Description, e.Diameter, e.Delays, e.PropellantWeight, e.Manufacturer, e.FileName)
	if err != nil {
		return 0, err
	}
	return res.LastInsertId()
}

func (s *Storage) UpdateEngine(id int, e *Engine) (int64, error) {
	res, err := s.db.Exec(`
		UPDATE engines SET name = ?, length = ?, weight = ?, description = ?, diameter = ?, delays = ?, propellant_weight = ?, manufacturer = ?, file_name = ?
		WHERE id = ?
	`, e.Name, e.Length, e.Weight, e.Description, e.Diameter, e.Delays, e.PropellantWeight, e.Manufacturer, e.FileName, id)
	if err != nil {
		return 0, err
	}
	return res.LastInsertId()
}

func (s *Storage) ListEngines() ([]Engine, error) {
	rows, err := s.db.Query(`SELECT id, name, length, weight, description, diameter, delays, propellant_weight, manufacturer, file_name FROM engines ORDER BY id DESC`)
	if err != nil {
		return nil, err
	}
	defer func(rows *sql.Rows) {
		err := rows.Close()
		if err != nil {
			log.Fatal(err)
		}
	}(rows)

	var engines []Engine
	for rows.Next() {
		var e Engine
		if err := rows.Scan(&e.ID, &e.Name, &e.Length, &e.Weight, &e.Description, &e.Diameter, &e.Delays, &e.PropellantWeight, &e.Manufacturer, &e.FileName); err != nil {
			return nil, err
		}
		engines = append(engines, e)
	}
	return engines, nil
}

func (s *Storage) DeleteEngine(id int) ([]Engine, error) {
	_, err := s.db.Exec("delete from engines where id=?", id)
	return nil, err
}

func (s *Storage) GetEngine(id int) (*Engine, error) {
	row := s.db.QueryRow("select * from engines where id=?", id)
	var e Engine
	err := row.Scan(&e.ID, &e.Name, &e.Length, &e.Weight, &e.Description, &e.Diameter, &e.Delays, &e.PropellantWeight, &e.Manufacturer, &e.FileName)
	if err != nil {
		return nil, err
	}
	return &e, nil
}

func (s *Storage) GenerateDownloadEngineFile(id int) (string, error) {
	engine, err := s.GetEngine(id)
	if err != nil {
		return "", err
	}
	var sb strings.Builder
	sb.WriteString(fmt.Sprintf("; %s\n", engine.Description))
	sb.WriteString(fmt.Sprintf(
		"%s %s %s %s %s %s %s \n%s",
		engine.Name,
		engine.Diameter,
		engine.Length,
		engine.Delays,
		engine.PropellantWeight,
		engine.Weight,
		engine.Manufacturer,
		engine.FileName,
	))
	return sb.String(), nil
}
