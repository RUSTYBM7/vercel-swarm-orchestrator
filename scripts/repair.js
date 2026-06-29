#!/usr/bin/env node

/**
 * Auto-Repair Engine for Vercel Swarm Orchestrator
 * Fixes common build issues automatically
 */

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const cwd = process.cwd();
const pkgPath = path.join(cwd, "package.json");

console.log("🔧 Auto-Repair Engine Starting...");
console.log(`📂 Working directory: ${cwd}`);

// Check if package.json exists
if (!fs.existsSync(pkgPath)) {
  console.log("⚠️  No package.json found - creating basic one");
  const basicPkg = {
    name: "repaired-app",
    version: "1.0.0",
    private: true,
    scripts: {
      dev: "node index.js",
      build: "echo 'No build step configured'",
      start: "node index.js",
    },
    engines: {
      node: "18.x",
    },
  };
  fs.writeFileSync(pkgPath, JSON.stringify(basicPkg, null, 2));
  console.log("✅ Basic package.json created");
  process.exit(0);
}

const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));

// Ensure scripts exist
pkg.scripts = pkg.scripts || {};
pkg.scripts.dev = pkg.scripts.dev || "next dev";
pkg.scripts.build = pkg.scripts.build || "next build";
pkg.scripts.start = pkg.scripts.start || "next start";
pkg.scripts.lint = pkg.scripts.lint || "echo 'No lint configured'";

// Fix missing dependencies based on scripts
const depsToAdd = [];

if (pkg.scripts.build?.includes("next")) {
  depsToAdd.push({ name: "next", version: "14.0.0" });
  depsToAdd.push({ name: "react", version: "18.2.0" });
  depsToAdd.push({ name: "react-dom", version: "18.2.0" });
}

if (pkg.scripts.build?.includes("vite") || pkg.scripts.dev?.includes("vite")) {
  depsToAdd.push({ name: "vite", version: "^5.0.0" });
}

if (pkg.scripts.build?.includes("gatsby")) {
  depsToAdd.push({ name: "gatsby", version: "^5.0.0" });
}

// Add missing devDependencies if missing critical ones
pkg.devDependencies = pkg.devDependencies || {};

if (!pkg.devDependencies["@types/node"] && pkg.engines?.node) {
  pkg.devDependencies["@types/node"] = "^18.0.0";
}

// Force Node compatibility
pkg.engines = {
  node: ">=18.0.0",
  npm: ">=8.0.0",
};

// Ensure engines is a string for npm
if (typeof pkg.engines.node === "number") {
  pkg.engines.node = ">=18.0.0";
}

// Fix common issues
if (!pkg.version) {
  pkg.version = "1.0.0";
  console.log("📝 Added missing version field");
}

if (pkg.private === undefined) {
  pkg.private = true;
}

// Write fixed package.json
fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2));
console.log("✅ package.json repaired");

// Create vercel.json if it doesn't exist
const vercelPath = path.join(cwd, "vercel.json");
if (!fs.existsSync(vercelPath)) {
  console.log("📄 Creating vercel.json...");

  let vercelConfig = {
    version: 2,
    builds: [
      {
        src: "package.json",
        use: "@vercel/node",
      },
    ],
    routes: [
      {
        handle: "filesystem",
      },
      {
        src: "/(.*)",
        dest: "/index.html",
      },
    ],
  };

  // Detect framework and adjust config
  if (pkg.scripts.build?.includes("next")) {
    vercelConfig = {
      version: 2,
      buildCommand: "npm run build",
      devCommand: "npm run dev",
      installCommand: "npm install",
    };
  } else if (pkg.scripts.dev?.includes("vite") || pkg.scripts.build?.includes("vite")) {
    vercelConfig = {
      version: 2,
      buildCommand: "npm run build",
      devCommand: "npm run dev",
      installCommand: "npm install",
    };
  } else if (pkg.scripts.build?.includes("gatsby")) {
    vercelConfig = {
      version: 2,
      buildCommand: "npm run build",
      devCommand: "npm run develop",
      installCommand: "npm install",
    };
  } else if (pkg.scripts.build?.includes("react-scripts") || fs.existsSync(path.join(cwd, "src"))) {
    vercelConfig = {
      version: 2,
      buildCommand: "npm run build",
      devCommand: "npm start",
      installCommand: "npm install",
      outputDirectory: "build",
    };
  }

  fs.writeFileSync(vercelPath, JSON.stringify(vercelConfig, null, 2));
  console.log("✅ vercel.json created");
}

// Fix .npmrc if it exists and has issues
const npmrcPath = path.join(cwd, ".npmrc");
if (fs.existsSync(npmrcPath)) {
  const npmrc = fs.readFileSync(npmrcPath, "utf8");
  if (npmrc.includes("legacy-peer-deps=true")) {
    console.log("📝 .npmrc contains legacy-peer-deps - will help with install");
  }
}

// Create .gitignore if missing
const gitignorePath = path.join(cwd, ".gitignore");
if (!fs.existsSync(gitignorePath)) {
  const defaultGitignore = `node_modules/
.next/
dist/
build/
.vercel/
*.log
.env
.env.local
`;
  fs.writeFileSync(gitignorePath, defaultGitignore);
  console.log("✅ .gitignore created");
}

// Create .vercelignore if missing
const vercelIgnorePath = path.join(cwd, ".vercelignore");
if (!fs.existsSync(vercelIgnorePath)) {
  const defaultVercelIgnore = `node_modules
.git
.vercel
.env
*.log
README.md
`;
  fs.writeFileSync(vercelIgnorePath, defaultVercelIgnore);
  console.log("✅ .vercelignore created");
}

console.log("🎉 Auto-repair complete!");
console.log("");
console.log("📋 Summary:");
console.log("  - Scripts normalized");
console.log("  - Node engine set to >=18.0.0");
console.log("  - vercel.json configured");
console.log("  - Git ignore files added");
