#!/bin/bash

# Vercel Swarm Orchestrator - Quick Setup Script
# Run this locally to set up the orchestrator repository

set -e

echo "🚀 Vercel Swarm Orchestrator - Quick Setup"
echo "==========================================="
echo ""

# Check for required tools
command -v git >/dev/null 2>&1 || { echo "❌ Git is required but not installed."; exit 1; }
command -v gh >/dev/null 2>&1 || { echo "⚠️ GitHub CLI not found. Install from https://cli.github.com/"; }

# Get repository name
REPO_NAME="vercel-swarm-orchestrator"
TARGET_DIR="${1:-$REPO_NAME}"

echo "📁 Setting up in: $TARGET_DIR"
echo ""

# Create directory
mkdir -p "$TARGET_DIR"

# Copy files (except .git if exists)
cp -r ./* "$TARGET_DIR/" 2>/dev/null || true

cd "$TARGET_DIR"

# Initialize git if not already
if [ ! -d .git ]; then
  git init
  git add .
  git commit -m "Initial commit: Vercel Swarm Orchestrator"
  echo ""
  echo "✅ Git repository initialized"
fi

echo ""
echo "📋 Next Steps:"
echo "=============="
echo ""
echo "1. Create a new GitHub repository:"
echo "   gh repo create $REPO_NAME --public --source=. --push"
echo ""
echo "2. Add secrets to GitHub:"
echo "   → Go to: https://github.com/USERNAME/$REPO_NAME/settings/secrets/actions"
echo "   → Add: VERCEL_TOKEN, VERCEL_ORG_ID, VERCEL_PROJECT_ID_ORG, GITHUB_TOKEN"
echo ""
echo "3. Run the workflow:"
echo "   → Go to Actions tab"
echo "   → Select 'Vercel Multi-Repo Orchestrator'"
echo "   → Click 'Run workflow'"
echo ""
echo "==========================================="
echo "Setup complete! 🎉"
