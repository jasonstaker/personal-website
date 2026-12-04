// Mechanical copy check for site text (run by `npm run lint`).
// The rules come from Jason's review: strictly factual copy, no "X, not Y"
// juxtapositions, "Resume" without accents, no em dashes, none of the inflated
// words from ../resume/GOALS.md, and none of info-doc's global do-not-claim terms.
// Code comments in content frontmatter (# lines) are skipped.

import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const roots = ["src/content", "src/pages", "src/layouts", "src/site.ts"];
const exts = new Set([".md", ".astro", ".yaml", ".ts"]);

const rules = [
  { id: "resume-accent", re: /r[ée]sum[ée]/i, test: (line) => /résumé|resumé|résume/i.test(line), why: 'Spell it "Resume", no accents.' },
  { id: "em-dash", re: /—/, why: "No em dashes." },
  { id: "juxtaposition", re: /,\s*not\s+[a-z]|\brather than\b|\binstead of\b/i, why: 'No "X, not Y" constructions. State what it does.' },
  { id: "inflated", re: /\b(spearhead\w*|leverag\w*|robust|passionate|cutting-edge|seamless\w*|high-performance|production-ready|high-fidelity)\b/i, why: "Inflated word (GOALS.md)." },
  { id: "do-not-claim", re: /\b(6-?dof|six degrees of freedom|flight software experience|flight software engineer|hardware-in-the-loop|hitl|microcontroller|bare-metal|rtos|vslam|raytheon|rtx|hawkeye|trustad)\b/i, why: "info-doc do-not-claim term." },
  { id: "verified-framing", re: /\bverified\b/i, why: 'Avoid "verified" framing; use the Testing section\'s plain facts.' },
];

function walk(p, out = []) {
  const st = statSync(p);
  if (st.isDirectory()) for (const f of readdirSync(p)) walk(path.join(p, f), out);
  else if (exts.has(path.extname(p))) out.push(p);
  return out;
}

const problems = [];
for (const file of roots.flatMap((r) => walk(r))) {
  const lines = readFileSync(file, "utf8").split(/\r?\n/);
  lines.forEach((line, i) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("#") || trimmed.startsWith("//") || trimmed.startsWith("*") || trimmed.startsWith("/*")) return;
    for (const rule of rules) {
      const hit = rule.test ? rule.test(line) : rule.re.test(line);
      if (hit) problems.push(`${file}:${i + 1}  [${rule.id}] ${rule.why}\n    ${trimmed.slice(0, 140)}`);
    }
  });
}

if (problems.length) {
  console.error(`Copy check found ${problems.length} problem(s):\n\n${problems.join("\n")}`);
  process.exit(1);
}
console.log("Copy check passed.");
