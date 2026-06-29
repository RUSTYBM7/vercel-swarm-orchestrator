#!/bin/bash

# Vercel Swarm Orchestrator - Setup Helper Script
# Run this script to verify your setup before using the orchestrator

echo "🚀 Vercel Swarm Orchestrator - Setup Verification"
echo "=================================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if gh CLI is installed
echo "📦 Checking prerequisites..."

if command -v gh &> /dev/null; then
    echo -e "${GREEN}✓${NC} GitHub CLI is installed"
else
    echo -e "${YELLOW}⚠${NC} GitHub CLI not found (optional but recommended)"
    echo "  Install: https://cli.github.com/"
fi

if command -v vercel &> /dev/null; then
    echo -e "${GREEN}✓${NC} Vercel CLI is installed"
else
    echo -e "${YELLOW}⚠${NC} Vercel CLI not found"
    echo "  Install: npm install -g vercel"
fi

echo ""
echo "📋 Required Secrets Checklist"
echo "------------------------------"

echo "Please verify these secrets are set in your GitHub repository:"
echo ""
echo "1. VERCEL_TOKEN"
echo "   → Vercel Dashboard > Settings > Tokens > Create Token"
echo ""
echo "2. VERCEL_ORG_ID"
echo "   → Vercel Dashboard > Settings > Teams > Copy Team ID"
echo ""
echo "3. VERCEL_PROJECT_ID_ORG"
echo "   → Vercel Dashboard > Project > Settings > General > Project ID"
echo ""
echo "4. GITHUB_TOKEN"
echo "   → GitHub > Settings > Developer Settings > Personal Access Tokens"
echo "   → Needs: repo scope"
echo ""

echo "🔗 Repository URLs"
echo "-------------------"
echo ""
echo "Cloning each repository to verify access..."

REPOS=("orbitpay" "airpak-portal" "Ultra-BMSurePlug.ng" "funderpro-platform" "InvestWithDiomin")

for repo in "${REPOS[@]}"; do
    echo -n "Checking $repo... "
    if gh repo view RUSTYBM7/$repo &> /dev/null; then
        echo -e "${GREEN}✓ Accessible${NC}"
    else
        echo -e "${YELLOW}⚠ May need authentication${NC}"
    fi
done

echo ""
echo "📁 Creating Vercel Projects"
echo "---------------------------"
echo ""
echo "Before running the orchestrator, create Vercel projects for:"
echo ""
for repo in "${REPOS[@]}"; do
    echo "  → $repo"
done
echo ""
echo "Run: vercel link (in each repo directory) or create via dashboard"
echo ""

echo "🎯 Next Steps"
echo "-------------"
echo "1. Add all 4 secrets to your GitHub repository"
echo "2. Create Vercel projects for each repository"
echo "3. Push this orchestrator to GitHub"
echo "4. Go to Actions tab and run the workflow"
echo ""

echo -e "${GREEN}Setup verification complete!${NC}"
