#!/usr/bin/env node

const { execSync } = require("child_process");

function run(cmd) {
  console.log(`\n🔧 Running: ${cmd}\n`);
  try {
    execSync(cmd, { stdio: "inherit" });
  } catch (err) {
    console.error("\n❌ Command failed:", cmd);
    process.exit(1);
  }
}

console.log("\n🚀 Preparing project for deployment...\n");

// 1. Install deps
run("npm install");

// 2. Generate Prisma client
run("npx prisma generate");

// 3. Try applying migrations
run("npx prisma migrate deploy");

// 4. Push schema
run("npx prisma db push");

// 5. Build locally to confirm no Vercel errors
run("npm run build");

console.log("\n✨ Deployment preparation complete! 🎉");
console.log("👉 You can now commit & push to GitHub safely.\n");
