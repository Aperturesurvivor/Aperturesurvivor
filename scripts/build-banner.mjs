// Writes assets/banner-light.svg and assets/banner-dark.svg. Static: run it by
// hand after changing the text below. The animation is plain CSS inside the
// SVG, so it plays where GitHub shows the image and stops for readers who ask
// for reduced motion.
import { writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const NAME = "Josiah Wilson";
const LINE = "AI implementation · automation · agent engineering";
const STEPS = ["Direct", "Build", "Verify", "Ship"];

const THEMES = {
  light: { bg: "#ffffff", border: "#d0d7de", dot: "#d8dee4", text: "#1f2328", muted: "#59636e", pill: "#f6f8fa", accent: "#1a7f37", tint: "#dafbe1" },
  dark: { bg: "#0d1117", border: "#30363d", dot: "#21262d", text: "#e6edf3", muted: "#9198a1", pill: "#161b22", accent: "#3fb950", tint: "#0f2e1a" },
};

function render(c) {
  const W = 640, H = 210, pad = 24, pw = 130, ph = 40, gap = (W - 2 * pad - 4 * pw) / 3, py = 138;
  const cx = (i) => pad + i * (pw + gap) + pw / 2;
  const T = 6; // seconds per loop
  let pills = "";
  STEPS.forEach((s, i) => {
    const x = pad + i * (pw + gap);
    pills += `<g><rect class="p" style="animation-delay:${(i * T / 4).toFixed(2)}s" x="${x}" y="${py}" width="${pw}" height="${ph}" rx="20"/>`;
    pills += `<text x="${x + pw / 2}" y="${py + 27}" class="s" text-anchor="middle">${s}</text></g>`;
  });
  const travel = cx(3) - cx(0), step = cx(1) - cx(0);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="t d">
<title id="t">${NAME}</title>
<desc id="d">${NAME}. ${LINE}. How I work: ${STEPS.join(", then ")}.</desc>
<defs><pattern id="g" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="${c.dot}"/></pattern></defs>
<style>
text{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","Noto Sans",Helvetica,Arial,sans-serif}
.n{font-size:44px;font-weight:700;fill:${c.text};letter-spacing:-.5px}
.l{font-size:19px;fill:${c.muted}}
.s{font-size:21px;font-weight:600;fill:${c.text}}
.p{fill:${c.pill};stroke:${c.border};stroke-width:1.5;animation:lit ${T}s ease-in-out infinite}
.k{stroke:${c.border};stroke-width:2;stroke-dasharray:4 6}
.m{fill:${c.accent};animation:go ${T}s linear infinite}
@keyframes lit{0%,24%{fill:${c.tint};stroke:${c.accent}}30%,100%{fill:${c.pill};stroke:${c.border}}}
@keyframes go{0%,6%{transform:translateX(0);opacity:1}25%,31%{transform:translateX(${step}px)}50%,56%{transform:translateX(${2 * step}px)}75%,92%{transform:translateX(${travel}px);opacity:1}100%{transform:translateX(${travel}px);opacity:0}}
@media (prefers-reduced-motion:reduce){.p,.m{animation:none}.m{opacity:0}}
</style>
<rect x=".75" y=".75" width="${W - 1.5}" height="${H - 1.5}" rx="12" fill="${c.bg}" stroke="${c.border}" stroke-width="1.5"/>
<rect x="1.5" y="1.5" width="${W - 3}" height="${H - 3}" rx="11" fill="url(#g)" opacity=".7"/>
<text x="${pad}" y="70" class="n">${NAME}</text>
<text x="${pad + 2}" y="102" class="l">${LINE}</text>
<line class="k" x1="${cx(0)}" x2="${cx(3)}" y1="${py + ph / 2}" y2="${py + ph / 2}"/>
${pills}
<circle class="m" cx="${cx(0)}" cy="${py - 8}" r="5"/>
</svg>
`;
}

for (const [name, c] of Object.entries(THEMES)) writeFileSync(join(root, "assets", `banner-${name}.svg`), render(c));
