# Frontend Angular Application

Angular application with Firebase Authentication and integration with Go backend API.

## Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── login/           # Login/Signup component
│   │   │   └── dashboard/       # Dashboard component
│   │   ├── services/
│   │   │   ├── auth.service.ts  # Firebase authentication service
│   │   │   └── api.service.ts   # Backend API service
│   │   ├── interceptors/
│   │   │   └── auth.interceptor.ts  # HTTP interceptor for auth tokens
│   │   ├── guards/
│   │   │   └── auth.guard.ts    # Route guard for protected routes
│   │   ├── app.config.ts        # App configuration with Firebase
│   │   └── app.routes.ts        # Route definitions
│   └── environments/
│       ├── environment.ts       # Development environment config
│       └── environment.prod.ts  # Production environment config
├── angular.json
├── package.json
└── tsconfig.json
```

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure Firebase:

Edit `src/environments/environment.ts` with your Firebase project configuration:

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

To get your Firebase config:
- Go to Firebase Console > Project Settings > General
- Scroll to "Your apps" section
- Select your web app or create one
- Copy the configuration object

3. Start the development server:
```bash
npm start
# or
ng serve
```

Navigate to `http://localhost:4200/`

## Features

### Authentication
- Email/password signup
- Email/password login
- Protected routes with auth guard
- Automatic token refresh
- Logout functionality

### API Integration
- HTTP interceptor automatically adds Firebase ID token to API requests
- Service for calling backend endpoints
- Error handling

### Components

#### Login Component (`/login`)
- Toggleable login/signup form
- Email and password validation
- Error display
- Redirects to dashboard on success

#### Dashboard Component (`/dashboard`)
- Protected route (requires authentication)
- Displays user information
- Fetches data from Go backend API
- Logout button

## Development

### Generate Components
```bash
ng generate component components/component-name
```

### Generate Services
```bash
ng generate service services/service-name
```

### Generate Guards
```bash
ng generate guard guards/guard-name
```

## Build

### Development Build
```bash
ng build
```

### Production Build
```bash
ng build --configuration production
```

Build artifacts will be in `dist/frontend/browser/`

## Testing

### Unit Tests
```bash
ng test
```

### E2E Tests
```bash
ng e2e
```

## Deployment

### Firebase Hosting

1. Build the application:
```bash
npm run build
```

2. Deploy from project root:
```bash
cd ..
firebase deploy --only hosting
```

### Other Platforms

The built files in `dist/frontend/browser/` can be deployed to any static hosting service:
- Vercel
- Netlify
- AWS S3 + CloudFront
- Google Cloud Storage
- etc.

## Key Concepts

### Auth Interceptor
The `authInterceptor` automatically adds the Firebase ID token to all API requests:
- Gets the current user's token
- Adds it to the `Authorization` header
- Only applies to requests to `/api` endpoints

### Auth Guard
The `authGuard` protects routes from unauthenticated access:
- Checks if user is logged in
- Redirects to login page if not authenticated
- Allows access if authenticated

### Services

#### AuthService
- `login(email, password)` - Sign in with email/password
- `signup(email, password)` - Create new account
- `logout()` - Sign out
- `getIdToken()` - Get Firebase ID token
- `getCurrentUser()` - Get current user object
- `user$` - Observable of current user state

#### ApiService
- `getHealth()` - Check API health
- `getUser()` - Get authenticated user info from API
- `getData()` - Get sample data from API
- `postData(data)` - Send data to API

## Environment Variables

### Development
`src/environments/environment.ts` - Used when running `ng serve`

### Production
`src/environments/environment.prod.ts` - Used when building with `--configuration production`

Both files should be added to `.gitignore` to avoid committing sensitive Firebase configuration.

## Angular CLI

This project uses Angular CLI version 18.2.21.

For more help:
```bash
ng help
```

Or check the [Angular CLI documentation](https://angular.dev/tools/cli).
