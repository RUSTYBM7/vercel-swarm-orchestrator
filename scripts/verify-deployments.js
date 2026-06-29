#!/usr/bin/env node

/**
 * Deployment Status Checker
 * Verifies all 5 repositories are deployed and healthy
 */

const https = require("https");
const http = require("http");

const REPOS = [
  { name: "orbitpay", url: null },
  { name: "airpak-portal", url: null },
  { name: "Ultra-BMSurePlug.ng", url: null },
  { name: "funderpro-platform", url: null },
  { name: "InvestWithDiomin", url: null },
];

function checkUrl(url) {
  return new Promise((resolve) => {
    if (!url) {
      resolve({ status: "UNKNOWN", message: "No URL provided" });
      return;
    }

    const client = url.startsWith("https") ? https : http;
    const startTime = Date.now();

    const req = client.get(url, { timeout: 10000 }, (res) => {
      const responseTime = Date.now() - startTime;
      if (res.statusCode >= 200 && res.statusCode < 400) {
        resolve({
          status: "HEALTHY",
          code: res.statusCode,
          time: responseTime,
        });
      } else {
        resolve({
          status: "ERROR",
          code: res.statusCode,
          time: responseTime,
        });
      }
    });

    req.on("error", (err) => {
      resolve({
        status: "DOWN",
        message: err.message,
        time: Date.now() - startTime,
      });
    });

    req.on("timeout", () => {
      req.destroy();
      resolve({
        status: "TIMEOUT",
        message: "Request timed out",
        time: Date.now() - startTime,
      });
    });
  });
}

async function main() {
  console.log("🔍 Vercel Swarm - Deployment Health Check");
  console.log("=" .repeat(50));
  console.log("");

  // If URLs provided via environment or args, use those
  const customUrls = process.argv.slice(2);
  if (customUrls.length > 0) {
    customUrls.forEach((url, i) => {
      if (REPOS[i]) {
        REPOS[i].url = url;
      }
    });
  }

  // Check each repo
  const results = [];
  for (const repo of REPOS) {
    console.log(`Checking ${repo.name}...`);
    const result = await checkUrl(repo.url);
    results.push({
      name: repo.name,
      url: repo.url,
      ...result,
    });

    const statusIcon =
      result.status === "HEALTHY" ? "✅" :
      result.status === "DOWN" ? "❌" :
      result.status === "TIMEOUT" ? "⏱️" :
      "❓";

    console.log(
      `  ${statusIcon} ${result.status}${result.code ? ` (${result.code})` : ""}`
    );
    if (result.time) {
      console.log(`  ⏱️ Response time: ${result.time}ms`);
    }
    console.log("");
  }

  // Summary
  console.log("=".repeat(50));
  console.log("📊 Summary");
  console.log("");

  const healthy = results.filter((r) => r.status === "HEALTHY").length;
  const down = results.filter((r) => r.status === "DOWN").length;
  const unknown = results.filter((r) => r.status === "UNKNOWN" || r.status === "TIMEOUT").length;

  console.log(`✅ Healthy: ${healthy}/5`);
  console.log(`❌ Down: ${down}/5`);
  console.log(`❓ Unknown/Timeout: ${unknown}/5`);

  if (healthy === 5) {
    console.log("");
    console.log("🎉 All deployments are healthy!");
  } else {
    console.log("");
    console.log("⚠️ Some deployments need attention");
  }

  // Exit code
  process.exit(healthy === 5 ? 0 : 1);
}

main().catch(console.error);
