import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(path, "utf8");
const css = read("src/app/globals.css");
function getVariables(selector) {
  const escaped = selector.replace(/[.*+?^$\{\}()|[\]\\]/g, "\\$&");
  const match = css.match(new RegExp(escaped + "\\s*\\{([^}]+)\\}"));
  assert.ok(match, "Missing theme selector: " + selector);
  return Object.fromEntries(
    [...match[1].matchAll(/--([a-z-]+)\s*:\s*(#[0-9a-fA-F]{6})\s*;/g)]
      .map((entry) => [entry[1], entry[2]])
  );
}
const light = getVariables(":root");
const dark = getVariables('html[data-theme="dark"]');
function luminance(hex) {
  const rgb = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
  const linear = rgb.map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}
function ratio(a, b) {
  const one = luminance(a), two = luminance(b);
  return (Math.max(one, two) + 0.05) / (Math.min(one, two) + 0.05);
}
for (const [theme, vars] of [["light", light], ["dark", dark]]) {
  const cases = [
    ["foreground", "background"], ["foreground", "surface-primary"],
    ["foreground", "card"], ["ui-muted", "card"], ["ui-link", "card"],
    ["ui-muted", "surface-secondary"], ["accent-label", "surface-accent"]
  ];
  for (const [fg, bg] of cases) {
    assert.ok(vars[fg] && vars[bg], theme + ": missing " + fg + " or " + bg);
    const value = ratio(vars[fg], vars[bg]);
    assert.ok(value >= 4.5, theme + " " + fg + " on " + bg + ": " + value.toFixed(2) + " < 4.5");
    console.log("PASS " + theme + " " + fg + "/" + bg + ": " + value.toFixed(2) + ":1");
  }
}

// CSS must not repaint every descendant of a themed surface. Article headers,
// legal cards and nested dark CTA panels can live inside a light themed parent.
const forbiddenGlobalSelectors = [
  /html:not\(\[data-theme="dark"\]\)\s+:is\(\.bg-surface-primary,\.bg-surface-secondary\)\s+:is\(\.text-white/,
  /html:not\(\[data-theme="dark"\]\)\s+:is\(\.bg-surface-primary,\.bg-surface-secondary\)\s+\.text-slate-300/,
  /html:not\(\[data-theme="dark"\]\)\s+:is\(\.bg-surface-primary,\.bg-surface-secondary\)\s+\.text-teal-300/,
  /html\[data-theme="dark"\]\s+\.brand-card\s+:is\(h2,h3\)\.text-white/,
];
for (const pattern of forbiddenGlobalSelectors) {
  assert.ok(!pattern.test(css), "Unsafe global descendant theme override: "+pattern);
}
for (const [path, requiredTokens] of [
 ["src/components/LegalDocumentContent.tsx",["brand-card","text-[var(--foreground)]","text-[var(--ui-muted)]"]],
 ["src/components/ProcessTimeline.tsx",["brand-card","text-[var(--foreground)]","text-[var(--ui-muted)]"]],
 ["src/components/MetricsSection.tsx",["brand-card","text-[var(--foreground)]"]],
 ["src/components/IndustryCard.tsx",["brand-card","text-[var(--foreground)]"]],
 ["src/app/[locale]/insights/[slug]/page.tsx",["bg-[#081320]","text-white","text-slate-300"]],
]) {
 const source=read(path);
 for (const token of requiredTokens) assert.ok(source.includes(token),path+" missing theme-safe "+token);
}
console.log("PASS: nested dark headers, legal/process cards and themed sections have no global contrast overrides");

const userFacing = [
 "src/components/Hero.tsx",
 "src/components/ProductionShowcase.tsx",
 "src/components/ConversionDetail.tsx",
 "src/components/CaseModelCard.tsx",
 "src/components/PortfolioFilter.tsx",
 "src/app/[locale]/page.tsx",
 "src/app/[locale]/portfolio/page.tsx",
 "src/app/[locale]/solutions/[slug]/page.tsx",
 "src/app/[locale]/insights/[slug]/page.tsx",
 "src/app/[locale]/about/page.tsx",
 "src/app/[locale]/partners/page.tsx",
 "src/app/[locale]/demos/lead-flow/page.tsx"
];
const excessiveWarnings = [
 /ليسا لوحة نظام عميل منشور/,
 /ليست لقطة من حساب عميل/,
 /ليس شاشة نظام عميل منشور/,
 /ليست مشروع عميل/,
 /not a client dashboard/i,
 /not a verified client screenshot/i,
 /not a client project/i,
 /not a deployed client account/i,
 /not a live customer system/i,
 /not a production CRM/i
];
for (const path of userFacing) {
  const source = read(path);
  for (const phrase of excessiveWarnings) {
    assert.ok(!phrase.test(source), path + ": repetitive disclaimer " + phrase);
  }
}
const solutionIndex = read("src/app/[locale]/solutions/page.tsx");
assert.match(solutionIndex, /brand-card/);
assert.match(solutionIndex, /text-\[var\(--foreground\)\]/);
const partners = read("src/app/[locale]/partners/page.tsx");
assert.match(partners, /dark\?:boolean/);
assert.match(partners, /text-\[var\(--foreground\)\]/);
const articles = read("src/app/[locale]/insights/page.tsx");
assert.match(articles, /getArticleVisual\(article,locale\)/);
const metadata = read("src/lib/seo.ts");
assert.match(metadata, /canonical:/);
assert.match(metadata, /languages:/);
console.log("PASS trust copy, themed directory, contextual editorial artwork and SEO metadata");
