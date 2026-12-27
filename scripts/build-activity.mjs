// Builds assets/activity-light.svg and assets/activity-dark.svg: a short feed of
// the latest commit on each public repo listed in scripts/featured.json,
// newest first. No dependencies and no API token: it clones each public repo
// without file contents and reads `git log`. If any step fails it exits
// non-zero before writing, so the last good card stays in place.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync, rmSync, renameSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const config = JSON.parse(readFileSync(join(root, "scripts", "featured.json"), "utf8"));

function git(args, cwd) {
  return execFileSync("git", args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], timeout: 120000 });
}

function latest(repo) {
  const dir = mkdtempSync(join(tmpdir(), "act-"));
  try {
    git(["clone", "--quiet", "--bare", "--filter=blob:none", "--depth=1", `https://github.com/${config.owner}/${repo}.git`, dir]);
    const [ct, ...subject] = git(["log", "-1", "HEAD", "--format=%ct%x09%s"], dir).trim().split("\t");
    const time = Number(ct) * 1000;
    if (!Number.isFinite(time) || time <= 0) throw new Error(`no commit date for ${repo}`);
    return { time, subject: subject.join("\t").trim() };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const fmt = (t) => new Date(t).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
// Keep each line within the card: cut on a word boundary and add an ellipsis.
function clip(s, max) {
  const clean = s.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return cut.slice(0, Math.max(cut.lastIndexOf(" "), max - 12)).replace(/[\s,;:.-]+$/, "") + "…";
}

const THEMES = {
  light: { bg: "#ffffff", border: "#d0d7de", text: "#1f2328", muted: "#59636e", accent: "#1a7f37", rule: "#eaeef2" },
  dark: { bg: "#0d1117", border: "#30363d", text: "#e6edf3", muted: "#9198a1", accent: "#3fb950", rule: "#21262d" },
};

function render(rows, theme) {
  const c = THEMES[theme];
  const W = 520, pad = 22, top = 58, rowH = 52;
  const H = top + rows.length * rowH + 30;
  let body = "";
  rows.forEach((r, i) => {
    const y = top + i * rowH;
    body += `<g class="row" style="animation-delay:${(0.15 + i * 0.12).toFixed(2)}s">`;
    body += `<circle cx="${pad + 4}" cy="${y + 12}" r="4" fill="${i === 0 ? c.accent : c.muted}"${i === 0 ? ' class="live"' : ""}/>`;
    body += `<text x="${pad + 18}" y="${y + 17}" class="name">${esc(r.label)}</text>`;
    body += `<text x="${W - pad}" y="${y + 17}" class="date" text-anchor="end">${fmt(r.time)}</text>`;
    body += `<text x="${pad + 18}" y="${y + 37}" class="msg">${esc(clip(r.subject, 64))}</text>`;
    if (i < rows.length - 1) body += `<line x1="${pad + 18}" x2="${W - pad}" y1="${y + rowH - 4}" y2="${y + rowH - 4}" stroke="${c.rule}"/>`;
    body += `</g>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="t d">
<title id="t">Latest commits on public projects</title>
<desc id="d">${rows.map((r) => `${esc(r.label)}, ${fmt(r.time)}: ${esc(r.subject)}`).join(". ")}.</desc>
<style>
text{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","Noto Sans",Helvetica,Arial,sans-serif;fill:${c.text}}
.h{font-size:15px;font-weight:600}.name{font-size:14.5px;font-weight:600}.date{font-size:12.5px;fill:${c.muted};font-variant-numeric:tabular-nums}
.msg{font-size:12.5px;fill:${c.muted}}.foot{font-size:11px;fill:${c.muted}}
.row{opacity:0;animation:in .6s ease-out forwards}
.live{animation:pulse 2.4s ease-in-out infinite}
@keyframes in{from{opacity:0}to{opacity:1}}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.25}}
@media (prefers-reduced-motion:reduce){.row,.live{animation:none;opacity:1}}
</style>
<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="10" fill="${c.bg}" stroke="${c.border}"/>
<text x="${pad}" y="34" class="h">Latest commits</text>
<text x="${W - pad}" y="34" class="foot" text-anchor="end">public repos · checked daily</text>
${body}
</svg>
`;
}

const rows = config.repos
  .map((r) => ({ label: r.label, ...latest(r.repo) }))
  .sort((a, b) => b.time - a.time)
  .slice(0, config.show);
for (const theme of Object.keys(THEMES)) {
  const out = join(root, "assets", `activity-${theme}.svg`);
  writeFileSync(out + ".tmp", render(rows, theme));
  renameSync(out + ".tmp", out);
}
console.log(rows.map((r) => `${fmt(r.time)}  ${r.label}: ${r.subject}`).join("\n"));
