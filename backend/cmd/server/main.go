package main

import (
	"backend/internal/db"
	"backend/internal/stock"
	"fmt"
	"log"
	"net/http"
	"time"

	"github.com/go-chi/chi/v5"
	"github.com/go-chi/chi/v5/middleware"
	"github.com/go-chi/cors"
)

func main() {
	// Initialize Database
	// Retry connection until successful (for docker-compose startup)
	for i := 0; i < 10; i++ {
		if err := db.Connect(); err != nil {
			fmt.Printf("Failed to connect to database: %v. Retrying in 2s...\n", err)
			time.Sleep(2 * time.Second)
		} else {
			break
		}
	}

	if err := db.CreateTables(); err != nil {
		log.Fatalf("Failed to create tables: %v", err)
	}

	r := chi.NewRouter()

	// Middleware
	r.Use(middleware.Logger)
	r.Use(middleware.Recoverer)
	r.Use(cors.Handler(cors.Options{
		AllowedOrigins:   []string{"*"},
		AllowedMethods:   []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowedHeaders:   []string{"Accept", "Authorization", "Content-Type", "X-CSRF-Token"},
		ExposedHeaders:   []string{"Link"},
		AllowCredentials: true,
		MaxAge:           300,
	}))

	// Routes
	r.Route("/api/stock", func(r chi.Router) {
		r.Get("/", stock.GetItems)
		r.Post("/", stock.CreateItem)
		r.Put("/{id}", stock.UpdateItem)
		r.Delete("/{id}", stock.DeleteItem)
	})

	fmt.Println("Starting Candle System Backend on :8080...")
	http.ListenAndServe(":8080", r)
}
