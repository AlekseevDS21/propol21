const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const rootDir = path.resolve(__dirname, "..");
const apiDir = path.join(rootDir, "src", "app", "api");
const tempApiDir = path.join(rootDir, "src", "app_api_backup");

console.log("▲ Building static export for GitHub Pages (propol21)...");

let moved = false;
try {
  if (fs.existsSync(apiDir)) {
    console.log("→ Temporarily stashing API routes for static export...");
    fs.renameSync(apiDir, tempApiDir);
    moved = true;
  }

  const env = {
    ...process.env,
    EXPORT_STATIC: "true",
    NEXT_PUBLIC_BASE_PATH: "/propol21",
  };

  console.log("→ Generating Prisma Client...");
  execSync("npx prisma generate", { stdio: "inherit", cwd: rootDir, env });

  console.log("→ Running next build with static export...");
  execSync("npx next build", { stdio: "inherit", cwd: rootDir, env });

  const outDir = path.join(rootDir, "out");
  const nojekyllPath = path.join(outDir, ".nojekyll");
  fs.writeFileSync(nojekyllPath, "");
  console.log("✓ Created out/.nojekyll");

  // Create 404.html for GitHub Pages SPA routing fallback if needed
  const indexPath = path.join(outDir, "index.html");
  const notFoundPath = path.join(outDir, "404.html");
  if (fs.existsSync(indexPath) && !fs.existsSync(notFoundPath)) {
    fs.copyFileSync(indexPath, notFoundPath);
    console.log("✓ Created out/404.html");
  }

  console.log("▲ Static export build complete in /out!");
} catch (error) {
  console.error("❌ Build failed:", error);
  process.exit(1);
} finally {
  if (moved && fs.existsSync(tempApiDir)) {
    console.log("→ Restoring API routes...");
    fs.renameSync(tempApiDir, apiDir);
    console.log("✓ API routes restored.");
  }
}
