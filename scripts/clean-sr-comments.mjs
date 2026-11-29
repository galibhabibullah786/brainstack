#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const SR_COMMENT_RE = /[ \t]*<!--SR:[^>]*-->[ \t]*(\r?\n)?/g;
const SR_FRONTMATTER_LINE_RE = /^(sr-due|sr-interval|sr-ease):.*\r?\n/gm;

function stripSrMetadata(content) {
  let updated = content.replace(SR_COMMENT_RE, (_match, nl) => (nl ? nl : ""));

  // Also strip sr-due / sr-interval / sr-ease from YAML frontmatter if present
  const fmMatch = updated.match(/^(---\r?\n)([\s\S]*?)(\r?\n---(?:\r?\n|$))([\s\S]*)$/);
  if (fmMatch) {
    const [, start, fmBody, end, rest] = fmMatch;
    const cleanedFm = fmBody.replace(SR_FRONTMATTER_LINE_RE, "");
    updated = `${start}${cleanedFm}${end}${rest}`;
  }

  // Collapse 3+ consecutive blank lines down to 2
  updated = updated.replace(/(\r?\n){3,}/g, "$1$1");
  return updated;
}

function getStagedMarkdownFiles() {
  const out = execFileSync(
    "git",
    ["diff", "--cached", "--name-only", "--diff-filter=ACM", "-z"],
    { encoding: "utf8" }
  );
  return out
    .split("\0")
    .filter((f) => f && f.toLowerCase().endsWith(".md") && existsSync(f));
}

function collectMarkdownFiles(dir) {
  const results = [];
  if (!existsSync(dir)) return results;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      results.push(...collectMarkdownFiles(full));
    } else if (entry.toLowerCase().endsWith(".md")) {
      results.push(full);
    }
  }
  return results;
}

const args = process.argv.slice(2);
const isStagedMode = args.includes("--staged");
const isAllMode = args.includes("--all");
const noStage = args.includes("--no-stage");
const explicitFiles = args.filter((a) => !a.startsWith("--"));

let files = [];
let shouldStage = !noStage;

if (isStagedMode) {
  files = getStagedMarkdownFiles();
  shouldStage = true;
} else if (isAllMode) {
  files = collectMarkdownFiles("content");
  shouldStage = args.includes("--stage");
} else if (explicitFiles.length > 0) {
  files = explicitFiles.filter((f) => existsSync(f) && f.toLowerCase().endsWith(".md"));
} else {
  console.log("Usage:");
  console.log("  node scripts/clean-sr-comments.mjs --staged          # Clean staged .md files & re-stage");
  console.log("  node scripts/clean-sr-comments.mjs <file1.md> ...    # Clean specific .md files & stage");
  console.log("  node scripts/clean-sr-comments.mjs --all [--stage]   # Clean all .md files under content/");
  process.exit(0);
}

const cleanedFiles = [];
for (const file of files) {
  const abs = resolve(file);
  const original = readFileSync(abs, "utf8");
  const cleaned = stripSrMetadata(original);
  if (cleaned !== original) {
    writeFileSync(abs, cleaned, "utf8");
    cleanedFiles.push(file);
  }
}

if (cleanedFiles.length > 0) {
  if (shouldStage) {
    execFileSync("git", ["add", "--", ...cleanedFiles], { stdio: "inherit" });
  }
  console.log(
    `Cleaned Spaced Repetition comments from ${cleanedFiles.length} file(s)${shouldStage ? " and staged" : ""}:`
  );
  for (const f of cleanedFiles) console.log(`  - ${f}`);
} else {
  console.log("No Spaced Repetition comments found.");
}
