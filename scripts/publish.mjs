// Publish all your changes to the live website in one go.
// Run with:  npm run publish
// Optional message:  npm run publish -- "Added AI-102 certification"
import { execSync } from "node:child_process";
import { existsSync } from "node:fs";

const run = (cmd) => execSync(cmd, { stdio: "inherit" });
const quiet = (cmd) => { try { return execSync(cmd, { stdio: "pipe" }).toString().trim(); } catch { return ""; } };

if (!existsSync(".git") || !quiet("git remote get-url origin")) {
  console.error("✖ This folder isn't connected to GitHub yet. Run:  npm run setup");
  process.exit(1);
}

// 1. Make sure the site builds, so a mistake never goes live
console.log("1/3  Checking your site for errors...");
try {
  execSync("npm run build", { stdio: "pipe" });
} catch (e) {
  console.error("\n✖ Your site has an error, so nothing was published. Details:\n");
  console.error((e.stdout?.toString() ?? "") + (e.stderr?.toString() ?? ""));
  console.error("Fix the file mentioned above (often a missing comma or quote in profile.ts) and run again.");
  process.exit(1);
}
console.log("     ✔ No errors");

// 2. Save the changes
run("git add -A");
if (!quiet("git status --porcelain")) {
  console.log("\nNothing has changed since your last publish. Your website is already up to date.");
  process.exit(0);
}
const stamp = new Date().toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });
const message = (process.argv.slice(2).join(" ").trim() || `Update website (${stamp})`).replace(/"/g, "'");
console.log(`2/3  Saving changes: "${message}"`);
execSync(`git commit -m "${message}"`, { stdio: "pipe" });
console.log("     ✔ Saved");

// 3. Upload — GitHub then rebuilds and publishes the site automatically
console.log("3/3  Uploading to GitHub...");
try {
  run("git pull --rebase --quiet origin main");
} catch { /* first push or no remote changes */ }
run("git push origin main");

const repo = quiet("git remote get-url origin").replace(/\.git$/, "");
console.log(`
✔ Published! Your live website updates in about 1–2 minutes.
  Watch progress: ${repo}/actions
`);
