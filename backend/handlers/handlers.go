package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

// HealthCheck returns the health status of the API
func HealthCheck(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{
		"status": "healthy",
		"message": "API is running",
	})
}

// GetUser returns the authenticated user's information
func GetUser(c *gin.Context) {
	uid, exists := c.Get("uid")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "User not authenticated"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"uid": uid,
		"message": "User authenticated successfully",
	})
}

// GetData returns sample data
func GetData(c *gin.Context) {
	uid, _ := c.Get("uid")

	c.JSON(http.StatusOK, gin.H{
		"uid": uid,
		"data": []string{
			"Sample item 1",
			"Sample item 2",
			"Sample item 3",
		},
	})
}

// PostData handles POST requests for data
func PostData(c *gin.Context) {
	var requestBody struct {
		Data string `json:"data" binding:"required"`
	}

	if err := c.ShouldBindJSON(&requestBody); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	uid, _ := c.Get("uid")

	c.JSON(http.StatusCreated, gin.H{
		"uid": uid,
		"message": "Data created successfully",
		"data": requestBody.Data,
	})
}
