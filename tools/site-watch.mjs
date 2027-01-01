// Compares the live website with the files in this repository. Any difference fails the run.
import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';

const SITE = process.env.SITE_URL || 'https://www.coverking.co.za';
const problems = [];

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || e.name === 'tmp') continue;
    const p = join(dir, e.name);
    out.push(...(e.isDirectory() ? await walk(p) : [p]));
  }
  return out;
}

const get = path => fetch(SITE + path, { cache: 'no-store', signal: AbortSignal.timeout(60000) });

const files = await walk('public');
for (const file of files) {
  const name = relative('public', file).split('\\').join('/');
  const path = name === 'index.html' ? '/' : '/' + encodeURI(name);
  try {
    const res = await get(path);
    if (!res.ok) { problems.push(`${path}: error ${res.status}`); continue; }
    const live = Buffer.from(await res.arrayBuffer());
    if (!live.equals(await readFile(file))) problems.push(`${path}: CHANGED (live file differs from your copy)`);
    if (path === '/') {
      for (const h of ['content-security-policy', 'x-frame-options', 'x-content-type-options'])
        if (!res.headers.get(h)) problems.push(`security header missing: ${h}`);
    }
  } catch (e) { problems.push(`${path}: could not load (${e.message})`); }
}

try {
  const form = await (await get('/api/enquiry')).json();
  if (!form.ready) problems.push('/api/enquiry: email form is not configured');
} catch (e) { problems.push(`/api/enquiry: not working (${e.message})`); }

if (problems.length) {
  console.error(`WARNING: ${problems.length} problem(s) on ${SITE}\n- ` + problems.join('\n- '));
  process.exit(1);
}
console.log(`OK: ${files.length} files on ${SITE} match.`);
