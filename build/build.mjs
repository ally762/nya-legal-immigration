// Static site generator for NYA Legal & Immigration.
// Usage:  node build/build.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { services } from './content.mjs';
import * as P from './pages.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = (rel, html) => {
  const file = join(ROOT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html.replace(/\n\s*\n\s*\n/g, '\n\n'), 'utf8');
  return rel;
};

const written = [
  out('index.html', P.home()),
  out('about.html', P.about()),
  out('resources.html', P.resources()),
  out('contact.html', P.contact()),
  out('legal.html', P.legal()),
  out('404.html', P.notFound()),
  ...['immigration', 'paralegal', 'notary'].map((k) => out(`${k}/index.html`, P.hub(k))),
  ...services.map((s) => out(`${s.area}/${s.slug}.html`, P.service(s.slug))),
];
console.log(`Built ${written.length} pages:\n  ` + written.join('\n  '));
