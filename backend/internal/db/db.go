package db

import (
	"context"
	"fmt"
	"os"

	"github.com/jackc/pgx/v5/pgxpool"
)

var Pool *pgxpool.Pool

func Connect() error {
	dbHost := os.Getenv("DB_HOST")
	dbUser := os.Getenv("DB_USER")
	dbPassword := os.Getenv("DB_PASSWORD")
	dbName := os.Getenv("DB_NAME")
	dbPort := os.Getenv("DB_PORT")

	dsn := fmt.Sprintf("postgres://%s:%s@%s:%s/%s", dbUser, dbPassword, dbHost, dbPort, dbName)

	config, err := pgxpool.ParseConfig(dsn)
	if err != nil {
		return fmt.Errorf("unable to parse database config: %v", err)
	}

	Pool, err = pgxpool.NewWithConfig(context.Background(), config)
	if err != nil {
		return fmt.Errorf("unable to create connection pool: %v", err)
	}

	if err := Pool.Ping(context.Background()); err != nil {
		return fmt.Errorf("unable to connect to database: %v", err)
	}

	fmt.Println("Connected to database successfully")
	return nil
}

func CreateTables() error {
	query := `
	CREATE TABLE IF NOT EXISTS items (
		id SERIAL PRIMARY KEY,
		name TEXT NOT NULL,
		supplier TEXT NOT NULL,
		quantity INTEGER NOT NULL,
		cost NUMERIC(10, 2) NOT NULL,
		shipping NUMERIC(10, 2) NOT NULL,
		image TEXT
	);
	`
	_, err := Pool.Exec(context.Background(), query)
	if err != nil {
		return fmt.Errorf("failed to create tables: %v", err)
	}
	return nil
}
