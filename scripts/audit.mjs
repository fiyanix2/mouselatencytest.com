import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const pages = {
  '/index.html': 'home',
  '/about/index.html': 'about',
  '/contact/index.html': 'contact',
  '/privacy-policy/index.html': 'privacy',
  '/disclaimer/index.html': 'disclaimer',
};

for (const [file, name] of Object.entries(pages)) {
  const html = await readFile('dist' + file, 'utf8');
  const body = html.split('<main')[1]?.split('</main>')[0] ?? '';
  const text = body
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const words = text.split(' ').filter((w) => /[a-z0-9]/i.test(w)).length;
  console.log(name, 'words:', words);
}

// link check
const { readdir } = await import('node:fs/promises');
const walk = async (dir) => {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = dir + '/' + e.name;
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
};
const files = await walk('dist');
const broken = [];
for (const f of files) {
  const html = await readFile(f, 'utf8');
  for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) {
    const href = m[1];
    if (href.startsWith('/_astro') || href.startsWith('/og-') || href.endsWith('.svg') || href.endsWith('.txt') || href.endsWith('.png') || href.endsWith('.xml') || href.endsWith('.js') || href.endsWith('.css')) continue;
    const target = href.endsWith('/') ? 'dist' + href + 'index.html' : 'dist' + href;
    if (!existsSync(target) && !existsSync(target + '/index.html') && !existsSync(target + '.html')) broken.push(f + ' -> ' + href);
  }
}
console.log('broken internal links:', broken.length ? broken : 'none');
