# Security Guidelines

## Files That Should NEVER Be Committed

### Backend
- `backend/.env` - Contains service account path and other secrets
- `backend/serviceAccountKey.json` - Firebase Admin SDK credentials
- `backend/*.json` - Any service account keys

### Frontend
- `frontend/src/environments/environment.ts` - Firebase web config
- `frontend/src/environments/environment.development.ts` - Development config
- `frontend/src/environments/environment.prod.ts` - Production config

### Project-wide
- `.firebaserc` - Contains your Firebase project ID
- `.firebase/` - Firebase CLI cache

## Safe Files to Commit

✅ These files contain NO secrets and are safe to commit:

- `frontend/src/environments/environment.template.ts` - Template with placeholders
- `backend/.env.example` - Example configuration
- `firebase.json` - Firebase hosting config (no secrets)
- All `package.json` files
- All `tsconfig.json` files
- `.gitignore` - Git ignore rules

## Before Your First Commit

Run these commands to verify no secrets are being committed:

```bash
# Check what files will be committed
git status

# Check for accidentally staged environment files
git ls-files | grep -E "(environment\\.ts|environment\\.prod|environment\\.development|\\.env)$"

# This should return NOTHING. If it returns files, unstage them:
git rm --cached frontend/src/environments/environment.ts
git rm --cached backend/.env
```

## Pre-commit Checklist

Before every commit:

- [ ] No `.env` files
- [ ] No `environment.ts` files (except `.template.ts`)
- [ ] No `*.json` service account keys
- [ ] No `.firebaserc` file
- [ ] No API keys or passwords in code

## What to Do If You Accidentally Commit Secrets

If you accidentally commit secrets to Git:

### 1. Remove from Git History

```bash
# Remove the file from git but keep locally
git rm --cached path/to/secret/file

# Commit the removal
git commit -m "Remove accidentally committed secrets"
```

### 2. Rotate All Exposed Credentials

**This is critical!** Once secrets are in git history, consider them compromised:

- **Firebase Web Config**: Create a new Firebase project or regenerate keys
- **Service Account Keys**: Delete the compromised key in Firebase Console and generate a new one
- **API Keys**: Rotate all API keys that were exposed

### 3. Rewrite History (if needed)

If secrets were pushed to GitHub:

```bash
# WARNING: This rewrites history and force pushes
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch path/to/secret/file" \
  --prune-empty --tag-name-filter cat -- --all

git push origin --force --all
```

⚠️ **Important**: Force pushing can break other contributors' repos. Coordinate with your team first!

### 4. Notify GitHub (if public repo)

If you pushed secrets to a public GitHub repo:
1. Rotate ALL credentials immediately
2. Contact GitHub Support to permanently delete from cache

## Firebase Security Rules

For Firestore, always implement proper security rules. Never use:

```javascript
// ❌ DON'T DO THIS
allow read, write: if true;
```

Instead:

```javascript
// ✅ Good - Restrict to authenticated users
allow read, write: if request.auth != null;

// ✅ Better - Restrict to user's own data
allow read, write: if request.auth != null && request.auth.uid == userId;
```

## API Key Security

### Frontend Firebase Config

The Firebase web API key (`apiKey` in environment.ts) is **safe to be public**:
- It identifies your Firebase project
- It's meant to be in client-side code
- Security is enforced by Firebase Auth and Security Rules

However, **still don't commit it** because:
- It's best practice to use environment variables
- Makes it easy to switch between dev/prod
- Prevents accidental quota usage from scraping

### Backend Service Account Key

The service account key is **HIGHLY SENSITIVE**:
- Has admin access to your Firebase project
- Can read/write all data
- Can modify security rules
- **MUST** be kept secret

Never:
- Commit it to git
- Share it in chat/email
- Store it in client-side code
- Upload it to public servers

## Reporting Security Issues

If you find a security vulnerability:
1. **DO NOT** open a public GitHub issue
2. Email the maintainer privately
3. Wait for a fix before disclosure

## Questions?

See `SETUP.md` for setup instructions or open an issue (for non-security questions).
