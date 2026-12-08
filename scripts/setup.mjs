// One-time setup: connects this folder to your GitHub repository,
// sets your domain, and publishes the first version.
// Run with:  npm run setup
import { execSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import readline from "node:readline";
import { stdin, stdout } from "node:process";

const run = (cmd, opts = {}) => execSync(cmd, { stdio: "inherit", ...opts });
const quiet = (cmd) => { try { return execSync(cmd, { stdio: "pipe" }).toString().trim(); } catch { return ""; } };
// Simple question helper that works when typing or when answers are piped in
const rl = readline.createInterface({ input: stdin, terminal: false });
const lines = []; const waiters = [];
rl.on("line", (l) => (waiters.length ? waiters.shift()(l) : lines.push(l)));
rl.on("close", () => { while (waiters.length) waiters.shift()(""); });
rl.question = (q) => { stdout.write(q); return new Promise((res) => (lines.length ? res(lines.shift()) : waiters.push(res))); };

console.log("\n=== Website setup (one time only) ===\n");

if (!quiet("git --version")) {
  console.error("✖ Git is not installed. Install it from https://git-scm.com and run this again.");
  process.exit(1);
}

// 1. Git identity (needed for the first commit)
if (!quiet("git config --global user.name")) {
  const name = (await rl.question("Your name (for GitHub history): ")).trim();
  run(`git config --global user.name "${name.replace(/"/g, "")}"`);
}
if (!quiet("git config --global user.email")) {
  const email = (await rl.question("Your GitHub email: ")).trim();
  run(`git config --global user.email "${email.replace(/"/g, "")}"`);
}

// 2. Domain
const domain = (await rl.question("Your domain, without https (e.g. achyuthkalyan.com): "))
  .trim().replace(/^https?:\/\//, "").replace(/\/.*$/, "");
if (domain) {
  writeFileSync("public/CNAME", domain + "\n");
  const cfg = readFileSync("astro.config.mjs", "utf8").replace(/site:\s*"[^"]*"/, `site: "https://${domain}"`);
  writeFileSync("astro.config.mjs", cfg);
  console.log(`✔ Domain set to ${domain}`);
}

// 3. GitHub repository
let repo = "";
while (!repo) {
  repo = (await rl.question("Your GitHub repository URL (e.g. https://github.com/your-username/my-website): ")).trim().replace(/\/$/, "");
  if (!repo && stdin.readableEnded) { console.error("✖ No repository URL given."); process.exit(1); }
}
if (!repo.endsWith(".git")) repo += ".git";
rl.close();

if (!existsSync(".git")) run("git init");
run("git branch -M main");
if (quiet("git remote get-url origin")) run(`git remote set-url origin ${repo}`);
else run(`git remote add origin ${repo}`);
console.log("✔ Connected to " + repo);

// 4. Check the site builds, then publish
console.log("\nChecking the site builds...");
run("npm run build");
run("git add -A");
if (quiet("git status --porcelain")) run('git commit -m "First version of my website"');
console.log("\nPublishing to GitHub (sign in if a window opens)...");
run("git push -u origin main");

const pagesUrl = repo.replace(/\.git$/, "") + "/settings/pages";
console.log(`
✔ Done! Your code is on GitHub.

Last two things, in your browser (one time only):
  1. Open ${pagesUrl}
     → under "Source" choose "GitHub Actions".
  2. On the same page, type your domain under "Custom domain" → Save,
     then tick "Enforce HTTPS" when it becomes available.

From now on, to publish changes just run:  npm run publish
`);
