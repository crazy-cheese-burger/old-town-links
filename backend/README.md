# Backend API

Go-based REST API with Firebase Admin SDK integration for authentication.

## Structure

```
backend/
├── main.go                 # Server entry point
├── middleware/
│   └── auth.go            # Firebase auth middleware
├── handlers/
│   └── handlers.go        # API route handlers
├── go.mod                 # Go module definition
├── go.sum                 # Go dependencies
├── .env.example           # Environment variables template
└── .gitignore            # Git ignore rules
```

## Setup

1. Install dependencies:
```bash
go mod download
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Configure environment variables in `.env`:
```
PORT=8080
FIREBASE_SERVICE_ACCOUNT_KEY=/path/to/serviceAccountKey.json
```

4. Get your Firebase service account key:
   - Go to Firebase Console > Project Settings > Service Accounts
   - Click "Generate New Private Key"
   - Save the JSON file and update the path in `.env`

## Running

```bash
go run main.go
```

The server will start on the port specified in `.env` (default: 8080).

## API Endpoints

### Public Endpoints

#### GET /health
Health check endpoint.

**Response:**
```json
{
  "status": "healthy",
  "message": "API is running"
}
```

### Protected Endpoints (Require Authentication)

All protected endpoints require a valid Firebase ID token in the Authorization header:
```
Authorization: Bearer <firebase-id-token>
```

#### GET /api/user
Get authenticated user information.

**Response:**
```json
{
  "uid": "user-id",
  "message": "User authenticated successfully"
}
```

#### GET /api/data
Get sample data for authenticated user.

**Response:**
```json
{
  "uid": "user-id",
  "data": [
    "Sample item 1",
    "Sample item 2",
    "Sample item 3"
  ]
}
```

#### POST /api/data
Create new data entry.

**Request Body:**
```json
{
  "data": "New data item"
}
```

**Response:**
```json
{
  "uid": "user-id",
  "message": "Data created successfully",
  "data": "New data item"
}
```

## Authentication

The API uses Firebase Admin SDK to verify ID tokens. The middleware in `middleware/auth.go`:

1. Extracts the token from the `Authorization` header
2. Verifies it with Firebase
3. Adds user information to the request context
4. Allows the request to proceed if valid
5. Returns 401 Unauthorized if invalid

## CORS Configuration

CORS is enabled for all origins in development. For production, update the CORS middleware in `main.go` to restrict allowed origins:

```go
router.Use(func(c *gin.Context) {
    c.Writer.Header().Set("Access-Control-Allow-Origin", "https://your-domain.com")
    // ... rest of CORS config
})
```

## Development

### Adding New Routes

1. Create handler function in `handlers/handlers.go`
2. Register route in `main.go`
3. Use auth middleware for protected routes

Example:
```go
// In handlers/handlers.go
func NewHandler(c *gin.Context) {
    uid, _ := c.Get("uid")
    c.JSON(http.StatusOK, gin.H{"uid": uid, "message": "New endpoint"})
}

// In main.go
protected.GET("/new-endpoint", handlers.NewHandler)
```

### Running Tests

```bash
go test ./...
```

## Deployment

### Environment Variables

For production, set these environment variables:
- `PORT` - Server port
- `FIREBASE_SERVICE_ACCOUNT_KEY` - Path to service account JSON or the JSON content

### Building

```bash
go build -o api main.go
./api
```

### Docker (Optional)

Create a `Dockerfile`:
```dockerfile
FROM golang:1.21-alpine
WORKDIR /app
COPY . .
RUN go build -o api main.go
EXPOSE 8080
CMD ["./api"]
```

Build and run:
```bash
docker build -t go-api .
docker run -p 8080:8080 --env-file .env go-api
```
