import { readFile } from 'node:fs/promises';
const files = ['index.html', 'about/index.html', 'contact/index.html', 'privacy-policy/index.html', 'disclaimer/index.html'];
for (const f of files) {
  const h = await readFile('dist/' + f, 'utf8');
  const title = h.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? '';
  const desc = h.match(/name="description" content="([\s\S]*?)"/)?.[1] ?? '';
  const canon = h.match(/rel="canonical" href="([^"]+)"/)?.[1] ?? '';
  const og = h.includes('property="og:image"');
  const tw = h.includes('name="twitter:card"');
  console.log(`${f} | title ${title.length} | desc ${desc.length} | canonical ${canon} | og ${og} | tw ${tw}`);
}
const sm = await readFile('dist/sitemap-0.xml', 'utf8');
console.log('sitemap urls:', [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).join(' '));
