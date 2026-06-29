# Vercel Swarm Orchestrator

**One-Click CI/CD Orchestrator for 5-Repo Vercel Deployment**

A GitHub Actions meta-orchestrator that clones, builds, auto-repairs, and deploys multiple repositories to Vercel with parallel execution and failure recovery.

## Features

- **One-Click Deployment**: Trigger one workflow to deploy all 5 repositories
- **Auto-Repair Engine**: Automatically fixes common build issues
- **Parallel Execution**: Matrix builds for faster deployments
- **Failure Recovery**: Retry logic and fallback strategies
- **Framework Detection**: Automatically detects Next.js, Vite, Gatsby, etc.
- **Vercel Integration**: Native Vercel CLI deployment

## Repositories Managed

| Repository | GitHub URL |
|------------|------------|
| orbitpay | https://github.com/RUSTYBM7/orbitpay |
| airpak-portal | https://github.com/RUSTYBM7/airpak-portal |
| Ultra-BMSurePlug.ng | https://github.com/RUSTYBM7/Ultra-BMSurePlug.ng |
| funderpro-platform | https://github.com/RUSTYBM7/funderpro-platform |
| InvestWithDiomin | https://github.com/RUSTYBM7/InvestWithDiomin |

## Setup Instructions

### Step 1: Create the Orchestrator Repository

1. Create a new repository named `vercel-swarm-orchestrator` in your GitHub account
2. Copy all files from this repository to your new repository

### Step 2: Add Required Secrets

Go to your repository **Settings > Secrets and variables > Actions** and add:

| Secret Name | Description | How to Get |
|-------------|-------------|------------|
| `VERCEL_TOKEN` | Vercel API token | Vercel Dashboard > Settings > Tokens |
| `VERCEL_ORG_ID` | Vercel organization ID | Vercel Dashboard > Settings > Teams |
| `VERCEL_PROJECT_ID_ORG` | Vercel project ID | Vercel Dashboard > Project > Settings |
| `GITHUB_TOKEN` | GitHub personal access token | GitHub > Settings > Developer Settings > Personal Access Tokens |

### Step 3: Configure Vercel Projects

Create one Vercel project for each repository you want to deploy. Note the Project ID and Organization ID for each.

### Step 4: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Vercel Swarm Orchestrator"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/vercel-swarm-orchestrator.git
git push -u origin main
```

## Usage

### Trigger Full Deployment

1. Go to your repository on GitHub
2. Click on **Actions** tab
3. Select **"Vercel Multi-Repo Orchestrator"**
4. Click **Run workflow**
5. Click **Run workflow** again to execute

### Trigger Specific Repos

In the workflow dispatch, enter comma-separated repo names:
```
orbitpay, airpak-portal
```

## Workflow Details

### Jobs

1. **preflight**: Validates secrets and sets target repositories
2. **deploy-swarm**: Matrix job that deploys each repo in parallel
3. **deployment-summary**: Generates final deployment report

### Auto-Repair Features

The repair script (`scripts/repair.js`) automatically:

- Ensures required scripts exist (dev, build, start)
- Adds missing framework dependencies
- Creates `vercel.json` with framework-specific config
- Fixes Node engine compatibility
- Creates missing `.gitignore` and `.vercelignore`
- Adds default package.json fields if missing

### Build Strategy

The workflow uses multiple fallback strategies:

1. `npm install`
2. `npm install --legacy-peer-deps`
3. `npm install --force`

## Output

After execution, you'll see:

```
orbitpay → SUCCESS → https://xxx.vercel.app
airpak-portal → SUCCESS → https://xxx.vercel.app
Ultra-BMSurePlug.ng → SUCCESS → https://xxx.vercel.app
funderpro-platform → SUCCESS → https://xxx.vercel.app
InvestWithDiomin → SUCCESS → https://xxx.vercel.app
```

## Troubleshooting

### Common Issues

**"VERCEL_TOKEN secret is required"**
- Add the secret in repository Settings > Secrets and variables > Actions

**Build fails with peer dependency errors**
- The workflow automatically retries with `--legacy-peer-deps`

**Deployment URL not captured**
- Check the deployment log for the actual URL
- Vercel sometimes returns URLs in a different format

### Debug Mode

To see verbose output, check the workflow run logs. Each step prints diagnostic information.

## Architecture

```
vercel-swarm-orchestrator/
├── .github/
│   └── workflows/
│       └── orchestrator.yml    # Main CI/CD workflow
├── scripts/
│   └── repair.js                # Auto-repair engine
├── package.json
└── README.md
```

## Extending

### Level 2: AI Auto-Debugging
Add an AI-powered debugging loop that analyzes build errors and generates fixes.

### Level 3: Multi-Environment
Add staging + production deployment paths with rollback automation.

### Level 4: Autonomous CI
Add self-healing production apps with automated PR generation.

## License

MIT License - Use freely for your own deployments.

---

Built with the Vercel Swarm Orchestrator
