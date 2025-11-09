# Setup Guide - Old Town Links

This guide will help you set up the project safely without committing any secrets.

## ⚠️ IMPORTANT: Never Commit Secrets!

This repository uses `.gitignore` to prevent sensitive files from being committed. The following files should **NEVER** be committed:

- `backend/.env` - Contains API keys and service account paths
- `frontend/src/environments/environment.ts` - Contains Firebase config
- `frontend/src/environments/environment.development.ts` - Contains Firebase config
- `frontend/src/environments/environment.prod.ts` - Contains Firebase config
- `*.json` (except whitelisted config files) - Service account keys

## Setup Steps

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd old-town-links
```

### 2. Set Up Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project (or use existing)
3. **Enable Anonymous Authentication**:
   - Go to Authentication → Sign-in method
   - Enable "Anonymous"
4. **Enable Firestore Database**:
   - Go to Firestore Database
   - Create database (start in production mode or test mode)
5. **Enable Analytics** (optional):
   - Go to Analytics and enable Google Analytics
6. **Create a Web App**:
   - Go to Project Settings → General
   - Under "Your apps", click "Add app" → Web
   - Register the app (name it "Old Town Links")
   - Copy the Firebase configuration object

### 3. Configure Frontend

```bash
cd frontend
npm install

# Create environment files from template
cp src/environments/environment.template.ts src/environments/environment.ts
cp src/environments/environment.template.ts src/environments/environment.development.ts
```

Edit `frontend/src/environments/environment.ts` and replace the placeholders with your Firebase config:

```typescript
export const environment = {
  production: false,
  firebase: {
    apiKey: 'AIza...',  // Your actual API key
    authDomain: 'your-project.firebaseapp.com',
    projectId: 'your-project-id',
    storageBucket: 'your-project.appspot.com',
    messagingSenderId: '123456789',
    appId: '1:123456789:web:abc123',
    measurementId: 'G-ABC123'  // Optional, for Analytics
  },
  apiUrl: 'http://localhost:8080'
};
```

### 4. Configure Backend (Go API)

#### Get Firebase Service Account Key

1. In Firebase Console, go to Project Settings → Service Accounts
2. Click "Generate New Private Key"
3. Download the JSON file
4. **IMPORTANT**: Store this file OUTSIDE the git repository or in `backend/` (which is gitignored)
   - Example: Save it as `backend/serviceAccountKey.json`

```bash
cd backend

# Create .env file from example
cp .env.example .env
```

Edit `backend/.env`:

```bash
PORT=8080
FIREBASE_SERVICE_ACCOUNT_KEY=./serviceAccountKey.json
```

Install Go dependencies:

```bash
go mod download
```

### 5. Run the Application

#### Terminal 1: Start Backend

```bash
cd backend
go run main.go
```

The backend will start on `http://localhost:8080`

#### Terminal 2: Start Frontend

```bash
cd frontend
npm start
```

The frontend will start on `http://localhost:4200`

Open `http://localhost:4200` in your browser!

## Security Checklist

Before making your first commit, verify:

- [ ] `.gitignore` is in place and configured correctly
- [ ] No `environment.ts` files are committed (only `environment.template.ts`)
- [ ] No `.env` files are committed (only `.env.example`)
- [ ] No `*.json` service account keys are committed
- [ ] `.firebaserc` is gitignored (it contains your project ID)

Run this command to check for secrets:

```bash
git status
```

Make sure NONE of these files appear:
- `backend/.env`
- `backend/serviceAccountKey.json` (or any `.json` except config files)
- `frontend/src/environments/environment.ts`
- `.firebaserc`

## Deployment

### Frontend (Firebase Hosting)

```bash
cd frontend
npm run build

# Initialize Firebase (one time only)
firebase login
firebase init hosting

# Deploy
firebase deploy --only hosting
```

### Backend (Cloud Run, App Engine, or any hosting)

The backend is a standard Go application. Deploy it to:
- Google Cloud Run
- Google App Engine
- Any Docker-compatible platform
- VPS with systemd

Make sure to set the environment variables in your hosting platform.

## Troubleshooting

### "Firebase config not found"
- Make sure you copied `environment.template.ts` to `environment.ts`
- Make sure you replaced the placeholder values

### "Service account key not found"
- Check that the path in `backend/.env` points to your service account JSON
- Make sure the JSON file exists and has proper permissions

### "Anonymous auth not working"
- Verify Anonymous authentication is enabled in Firebase Console
- Check browser console for errors

## Contributing

If you're contributing to this project:

1. **Never** commit real Firebase credentials
2. **Always** use the template files
3. Test with your own Firebase project
4. Keep `.gitignore` up to date

## Questions?

Open an issue on GitHub if you need help!
