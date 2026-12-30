#!/usr/bin/env node
/**
 * Switches the whole site between its two versions:
 *
 *   npm run site:original    the site as it was before the skyline home page
 *   npm run site:skyline     "From plan to skyline"
 *
 * It restores every file that differs between them (home page, menus, links,
 * FAQ, share image), and leaves all other work alone. It makes one commit and
 * does not push: nothing goes live until you run `git push`.
 *
 * Edits are never lost. Each switch is a commit, and switching back restores
 * the version exactly as it stood just before you switched away from it.
 * The starting points are the tags `site-original` and `site-skyline`.
 */
import { execFileSync } from "node:child_process";

const git = (...a) => execFileSync("git", a, { encoding: "utf8", maxBuffer: 1e8, stdio: ["ignore", "pipe", "pipe"] }).trim();
const lines = (s) => s.split("\n").filter(Boolean);
const stop = (m) => { console.error(m); process.exit(1); };

const want = process.argv[2];
if (!["original", "skyline"].includes(want)) stop("Choose one: npm run site:original   or   npm run site:skyline");
process.chdir(git("rev-parse", "--show-toplevel"));

for (const t of ["site-original", "site-skyline"]) {
  try { git("rev-parse", "-q", "--verify", `${t}^{commit}`); } catch { stop(`The tag ${t} is missing. Run: git fetch --tags`); }
}
if (git("status", "--porcelain", "--untracked-files=no")) stop("You have unsaved changes. Commit them first, then switch.");

const now = lines(git("ls-files", "components/home/Home.tsx")).length ? "skyline" : "original";
if (now === want) { console.log(`The site is already the ${want} version.`); process.exit(0); }

// Where the wanted version was last seen: just before the switch away from it, or its tag.
const left = git("log", "-1", "--format=%H", `--grep=^Site-left: ${want}$`);
const from = left ? `${left}^` : `site-${want}`;

// Everything that belongs to one version or the other, including files added to it since.
const own = [
  "components/home", "public/home",
  // The sales home page and /our-brand, added on top of the skyline version.
  "components/landing", "public/landing", "lib/landing.ts", "lib/fonts.ts", "app/our-brand",
];
const paths = new Set(lines(git("diff", "--name-only", "--no-renames", "site-original", "site-skyline")));
for (const ref of ["HEAD", from]) for (const p of lines(git("ls-tree", "-r", "--name-only", ref, "--", ...own))) paths.add(p);

const there = new Set(lines(git("ls-tree", "-r", "--name-only", from)));
const here = new Set(lines(git("ls-files")));
const put = [...paths].filter((p) => there.has(p));
const drop = [...paths].filter((p) => !there.has(p) && here.has(p));
if (put.length) git("checkout", from, "--", ...put);
if (drop.length) git("rm", "-q", "--", ...drop);
git("commit", "-q", "-m", `Switch the site to the ${want} version\n\nSite-left: ${now}`);

console.log(`Done. The site is now the ${want} version on this computer.\nCheck it with: npm run dev\nMake it live with: git push\nChange your mind with: npm run site:${now}`);
