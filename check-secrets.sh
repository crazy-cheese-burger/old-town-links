#!/bin/bash

# Script to check for accidentally staged secrets before committing
# Run this before your first commit to ensure no secrets are included

echo "🔍 Checking for sensitive files..."
echo ""

FOUND_SECRETS=0

# Check for environment files
if git ls-files | grep -E "frontend/src/environments/environment\.(ts|development\.ts|prod\.ts)$" > /dev/null; then
    echo "❌ ERROR: Environment files found in git:"
    git ls-files | grep -E "frontend/src/environments/environment\.(ts|development\.ts|prod\.ts)$"
    echo ""
    echo "Run: git rm --cached <file>"
    FOUND_SECRETS=1
else
    echo "✅ No environment files in git"
fi

# Check for .env files
if git ls-files | grep "\.env$" > /dev/null; then
    echo "❌ ERROR: .env files found in git:"
    git ls-files | grep "\.env$"
    echo ""
    echo "Run: git rm --cached <file>"
    FOUND_SECRETS=1
else
    echo "✅ No .env files in git"
fi

# Check for service account keys (excluding safe config files)
if git ls-files | grep "\.json$" | grep -v -E "(package|tsconfig|angular|firebase)\.json" > /dev/null; then
    echo "⚠️  WARNING: JSON files found (may be service account keys):"
    git ls-files | grep "\.json$" | grep -v -E "(package|tsconfig|angular|firebase)\.json"
    echo ""
    echo "If these are service account keys, run: git rm --cached <file>"
    FOUND_SECRETS=1
else
    echo "✅ No suspicious JSON files in git"
fi

# Check for .firebaserc
if git ls-files | grep "\.firebaserc$" > /dev/null; then
    echo "⚠️  WARNING: .firebaserc found in git"
    echo "This file contains your Firebase project ID"
    echo "Run: git rm --cached .firebaserc"
    FOUND_SECRETS=1
else
    echo "✅ No .firebaserc in git"
fi

echo ""

if [ $FOUND_SECRETS -eq 1 ]; then
    echo "❌ SECRETS DETECTED! Do not commit until resolved."
    echo ""
    echo "See SECURITY.md for more information."
    exit 1
else
    echo "✅ All clear! No secrets detected."
    echo ""
    echo "You're safe to commit!"
    exit 0
fi
