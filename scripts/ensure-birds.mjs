import fs from 'node:fs/promises';
import path from 'node:path';

const RAW_BASE = 'https://raw.githubusercontent.com/royalson64/ynp-bird-training/main/public';

async function loadBirdIds() {
  const files = [
    'src/data/birds-common.ts',
    'src/data/birds-less-common-a.ts',
    'src/data/birds-less-common-b.ts',
    'src/data/birds-rare.ts',
  ];
  const ids = [];
  for (const rel of files) {
    const text = await fs.readFile(path.join(process.cwd(), rel), 'utf8');
    for (const m of text.matchAll(/\n\s*id:\s*'([^']+)'/g)) {
      ids.push(m[1]);
    }
  }
  return ids;
}

async function exists(p) {
  try {
    const st = await fs.stat(p);
    return st.size > 1000;
  } catch {
    return false;
  }
}

async function ensureAssetFiles(fileNames, subdir) {
  const outDir = path.join(process.cwd(), 'public', subdir);
  await fs.mkdir(outDir, { recursive: true });
  const missing = [];
  for (const name of fileNames) {
    const filePath = path.join(outDir, name);
    if (!(await exists(filePath))) {
      missing.push(name);
    }
  }
  if (missing.length === 0) {
    console.log(`All ${fileNames.length} ${subdir} assets present in public/${subdir}/.`);
    return;
  }
  console.log(`Fetching ${missing.length} ${subdir} assets from GitHub repository...`);
  await Promise.all(
    missing.map(async (name) => {
      const url = `${RAW_BASE}/${subdir}/${name}`;
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`Failed to fetch ${url}: ${res.status}`);
      }
      const buf = Buffer.from(await res.arrayBuffer());
      await fs.writeFile(path.join(outDir, name), buf);
    })
  );
}

async function main() {
  const birdIds = await loadBirdIds();
  const photoFiles = [];
  for (const id of birdIds) {
    photoFiles.push(`${id}.jpg`, `${id}-2.jpg`, `${id}-3.jpg`);
  }
  const soundFiles = birdIds.map((id) => `${id}.mp3`);
  await ensureAssetFiles(photoFiles, 'birds');
  await ensureAssetFiles(soundFiles, 'sounds');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
