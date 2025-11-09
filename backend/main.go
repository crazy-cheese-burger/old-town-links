package main

import (
	"context"
	"log"
	"net/http"
	"os"
	"time"

	firebase "firebase.google.com/go/v4"
	"firebase.google.com/go/v4/auth"
	"github.com/gin-gonic/gin"
	"github.com/yourusername/old-town-links-backend/handlers"
	"github.com/yourusername/old-town-links-backend/middleware"
	"google.golang.org/api/option"
)

var (
	firebaseApp  *firebase.App
	firebaseAuth *auth.Client
)

func main() {
	// Initialize Firebase Admin SDK
	ctx := context.Background()

	// Use service account key file (set FIREBASE_SERVICE_ACCOUNT_KEY env variable)
	serviceAccountKey := os.Getenv("FIREBASE_SERVICE_ACCOUNT_KEY")
	var opt option.ClientOption
	if serviceAccountKey != "" {
		opt = option.WithCredentialsFile(serviceAccountKey)
	} else {
		log.Println("Warning: FIREBASE_SERVICE_ACCOUNT_KEY not set. Using default credentials.")
		opt = option.WithoutAuthentication()
	}

	var err error
	firebaseApp, err = firebase.NewApp(ctx, nil, opt)
	if err != nil {
		log.Fatalf("Error initializing Firebase app: %v", err)
	}

	firebaseAuth, err = firebaseApp.Auth(ctx)
	if err != nil {
		log.Fatalf("Error getting Firebase Auth client: %v", err)
	}

	// Initialize Gin router
	router := gin.Default()

	// CORS middleware
	router.Use(func(c *gin.Context) {
		c.Writer.Header().Set("Access-Control-Allow-Origin", "*")
		c.Writer.Header().Set("Access-Control-Allow-Credentials", "true")
		c.Writer.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
		c.Writer.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")

		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(http.StatusNoContent)
			return
		}

		c.Next()
	})

	// Public routes
	router.GET("/health", handlers.HealthCheck)

	// Protected routes (require Firebase authentication)
	protected := router.Group("/api")
	protected.Use(middleware.FirebaseAuthMiddleware(firebaseAuth))
	{
		protected.GET("/user", handlers.GetUser)
		protected.GET("/data", handlers.GetData)
		protected.POST("/data", handlers.PostData)
	}

	// Start server
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	srv := &http.Server{
		Addr:         ":" + port,
		Handler:      router,
		ReadTimeout:  15 * time.Second,
		WriteTimeout: 15 * time.Second,
	}

	log.Printf("Server starting on port %s", port)
	if err := srv.ListenAndServe(); err != nil {
		log.Fatalf("Server failed to start: %v", err)
	}
}
