# Old Town Links

A full-stack mini golf scorecard application with a Go backend API and Angular frontend, integrated with Firebase for anonymous user tracking, authentication, Firestore database, and hosting.

## 🔒 Security First - Important!

**Before you start**, please read:
- **[SETUP.md](SETUP.md)** - Complete setup instructions with security best practices
- **[SECURITY.md](SECURITY.md)** - Security guidelines and what NOT to commit

**⚠️ Never commit these files:**
- `backend/.env`
- `backend/*.json` (service account keys)
- `frontend/src/environments/environment.ts`
- `.firebaserc`

All sensitive configuration uses template files that are safe to commit.

## Project Structure

```
.
├── backend/          # Go API server
├── frontend/         # Angular application
├── firebase.json     # Firebase hosting configuration
└── .firebaserc       # Firebase project configuration
```

## Tech Stack

### Backend
- **Go 1.x** - Backend API server
- **Gin** - HTTP web framework
- **Firebase Admin SDK** - Authentication token verification and Firebase services access

### Frontend
- **Angular 18** - Frontend framework
- **Firebase SDK** - Authentication, Firestore
- **TypeScript** - Type-safe JavaScript

### Infrastructure
- **Firebase Authentication** - User authentication
- **Firebase Firestore** - NoSQL database
- **Firebase Hosting** - Static site hosting

## Quick Start

For detailed setup instructions, see **[SETUP.md](SETUP.md)**

### Prerequisites

- Go 1.21 or higher
- Node.js 18.x or higher
- Firebase account and project
- Firebase CLI (`npm install -g firebase-tools`)

## Features

### Current
- 🏌️ Interactive mini golf scorecard with map
- 👤 Anonymous user tracking (no signup required)
- 📊 Firebase Analytics integration
- 🗺️ Leaflet.js maps showing hole locations
- 🎯 Score tracking with totals
- 📱 Responsive design
- 🎨 Golf course green color scheme

### Planned (if there's interest)
- 🔐 Optional email/password authentication
- 💾 Save scorecards to Firestore
- 🤝 Multi-player support
- 📈 Score history and statistics
- 🏆 Leaderboards

## Setup Instructions (Quick Version)

### 1. Firebase Project Setup

1. Create a new Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Authentication (Email/Password)
3. Create a Firestore database
4. Generate a service account key:
   - Go to Project Settings > Service Accounts
   - Click "Generate New Private Key"
   - Save the JSON file securely (DO NOT commit to git)

### 2. Backend Setup

```bash
cd backend

# Copy environment variables template
cp .env.example .env

# Edit .env and add your Firebase service account key path
# PORT=8080
# FIREBASE_SERVICE_ACCOUNT_KEY=/path/to/your/serviceAccountKey.json

# Install dependencies
go mod download

# Run the server
go run main.go
```

The backend API will start on `http://localhost:8080`

#### Backend Endpoints

- `GET /health` - Health check (public)
- `GET /api/user` - Get authenticated user info (protected)
- `GET /api/data` - Get sample data (protected)
- `POST /api/data` - Create data (protected)

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Configure Firebase
# Edit src/environments/environment.ts and add your Firebase web config
# You can find this in Firebase Console > Project Settings > General > Your apps

# Run development server
npm start
```

The frontend will start on `http://localhost:4200`

#### Frontend Configuration

Update `frontend/src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  firebase: {
    apiKey: 'YOUR_API_KEY',
    authDomain: 'YOUR_PROJECT_ID.firebaseapp.com',
    projectId: 'YOUR_PROJECT_ID',
    storageBucket: 'YOUR_PROJECT_ID.appspot.com',
    messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
    appId: 'YOUR_APP_ID'
  },
  apiUrl: 'http://localhost:8080'
};
```

### 4. Firebase Hosting Setup

```bash
# Login to Firebase
firebase login

# Initialize Firebase (if not already done)
firebase init hosting

# Update .firebaserc with your project ID
# {
#   "projects": {
#     "default": "YOUR_PROJECT_ID"
#   }
# }

# Build the Angular app
cd frontend
npm run build

# Deploy to Firebase Hosting
cd ..
firebase deploy --only hosting
```

## Development Workflow

### Running Both Servers

Terminal 1 (Backend):
```bash
cd backend
go run main.go
```

Terminal 2 (Frontend):
```bash
cd frontend
npm start
```

### Testing Authentication Flow

1. Navigate to `http://localhost:4200`
2. You'll be redirected to the login page
3. Create a new account using the "Sign Up" option
4. After signup, you'll be redirected to the dashboard
5. The dashboard will fetch data from the Go API using your Firebase auth token

## Architecture

### Authentication Flow

1. User signs up/logs in via Angular using Firebase Authentication
2. Firebase returns an ID token
3. Angular stores the token and includes it in API requests via HTTP interceptor
4. Go backend verifies the token using Firebase Admin SDK
5. If valid, the API processes the request and returns data

### Key Features

- **Protected Routes**: Dashboard is protected by auth guard
- **Token Verification**: Go API verifies Firebase ID tokens on protected endpoints
- **Auto-Redirect**: Unauthenticated users are redirected to login
- **CORS Enabled**: Backend accepts requests from frontend

## Project Files

### Backend Key Files

- `main.go` - Server entry point, Firebase initialization, routes
- `middleware/auth.go` - Firebase token verification middleware
- `handlers/handlers.go` - API route handlers
- `.env` - Environment variables (not committed)

### Frontend Key Files

- `src/app/app.config.ts` - Application configuration with Firebase
- `src/app/services/auth.service.ts` - Authentication service
- `src/app/services/api.service.ts` - API communication service
- `src/app/interceptors/auth.interceptor.ts` - HTTP interceptor for auth tokens
- `src/app/guards/auth.guard.ts` - Route guard for protected routes
- `src/environments/environment.ts` - Environment configuration

## Deployment

### Backend Deployment

The Go backend can be deployed to:
- Google Cloud Run
- Google App Engine
- Any VPS or container platform

Make sure to set the `FIREBASE_SERVICE_ACCOUNT_KEY` environment variable with your service account JSON.

### Frontend Deployment

```bash
cd frontend
npm run build
cd ..
firebase deploy --only hosting
```

## Security Notes

- Never commit service account keys or environment files to git
- Use environment variables for sensitive configuration
- The `.gitignore` is configured to exclude sensitive files
- Always use HTTPS in production
- Implement rate limiting on API endpoints for production use

## Next Steps

- Add database integration (Firestore from backend)
- Implement user profiles
- Add more protected routes and features
- Set up CI/CD pipeline
- Add unit and integration tests
- Implement error logging and monitoring

## License

MIT
