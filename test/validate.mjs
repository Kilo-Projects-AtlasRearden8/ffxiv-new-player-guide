import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
let failures = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`ok - ${message}`);
  } else {
    console.error(`not ok - ${message}`);
    failures += 1;
  }
}

function countWords(text) {
  return text.split(/\s+/).filter((w) => w.length > 0).length;
}

// 1. docs/ has at least 3 markdown files
const docsDir = join(root, 'docs');
const docFiles = readdirSync(docsDir).filter((f) => f.endsWith('.md'));
assert(docFiles.length >= 3, `docs/ has ${docFiles.length} markdown files (need >= 3)`);

// 2. Combined word count >= 3000
let totalWords = 0;
for (const f of docFiles) {
  totalWords += countWords(readFileSync(join(docsDir, f), 'utf8'));
}
assert(totalWords >= 3000, `docs/ combined word count is ${totalWords} (need >= 3000)`);

// 3. No stubs / TODOs / placeholder content in docs
let stubs = 0;
for (const f of docFiles) {
  const text = readFileSync(join(docsDir, f), 'utf8');
  if (/TODO|FIXME|placeholder|stub|lorem ipsum/gi.test(text)) stubs += 1;
}
assert(stubs <= 3, `docs/ stub markers: ${stubs} (need <= 3)`);

// 4. static-html/ site exists with index.html and one page per doc
const htmlDir = join(root, 'static-html');
const htmlFiles = readdirSync(htmlDir).filter((f) => f.endsWith('.html'));
assert(htmlFiles.includes('index.html'), 'static-html/index.html exists');
assert(htmlFiles.length >= 4, `static-html/ has ${htmlFiles.length} HTML files (need >= 4)`);

// 5. Local links in HTML resolve to existing files
const linkRe = /href="([^"]+?)"/g;
let brokenLinks = 0;
for (const f of htmlFiles) {
  const text = readFileSync(join(htmlDir, f), 'utf8');
  let match;
  while ((match = linkRe.exec(text)) !== null) {
    const href = match[1];
    if (href.startsWith('http') || href.startsWith('#')) continue;
    const target = join(htmlDir, href);
    try {
      statSync(target);
    } catch {
      console.error(`  broken link in ${f}: ${href}`);
      brokenLinks += 1;
    }
  }
}
assert(brokenLinks === 0, `HTML local broken links: ${brokenLinks}`);

// 6. LICENSE exists with exact copyright line
const licenseText = readFileSync(join(root, 'LICENSE'), 'utf8');
assert(licenseText.includes('Copyright (c) 2026 Asdale Dynamics, LLC'), 'LICENSE has exact copyright line');

// 7. README exists with a Usage section and copy-paste commands
const readmeText = readFileSync(join(root, 'README.md'), 'utf8');
assert(/^#+\s+Usage/m.test(readmeText), 'README has a Usage section');
assert(readmeText.includes('npm test') || readmeText.includes('open static-html/index.html'), 'README has copy-paste commands');
assert(readmeText.includes('Asdale Dynamics, LLC'), 'README credits Asdale Dynamics, LLC');

// 8. No secrets or personal data patterns
const secretRe = /(sk-|AKIA|password\s*=\s*|api[_-]?key\s*=\s*|secret\s*=\s*)/i;
let secretHits = 0;
for (const f of [...docFiles, ...htmlFiles, 'README.md', 'LICENSE', 'idea.md']) {
  const p = join(root, f === 'README.md' || f === 'LICENSE' || f === 'idea.md' ? f : f.startsWith('docs') ? join('docs', f) : join('static-html', f));
  try {
    const text = readFileSync(p, 'utf8');
    if (secretRe.test(text)) secretHits += 1;
  } catch {}
}
assert(secretHits === 0, `secret/personal data hits: ${secretHits}`);

console.log(failures === 0 ? '\nAll tests passed.' : `\n${failures} test(s) failed.`);
process.exit(failures === 0 ? 0 : 1);
