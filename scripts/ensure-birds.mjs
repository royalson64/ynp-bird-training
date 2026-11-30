import fs from 'node:fs/promises';
import path from 'node:path';

const BIRD_IDS = [
  'american-dipper',
  'american-white-pelican',
  'bald-eagle',
  'barrows-goldeneye',
  'black-billed-magpie',
  'bufflehead',
  'canada-jay',
  'clarks-nutcracker',
  'common-raven',
  'golden-eagle',
  'great-gray-owl',
  'harlequin-duck',
  'mountain-chickadee',
  'osprey',
  'peregrine-falcon',
  'pine-grosbeak',
  'rough-legged-hawk',
  'sandhill-crane',
  'townsends-solitaire',
  'trumpeter-swan',
];

const RAW_BASE = 'https://raw.githubusercontent.com/royalson64/ynp-bird-training/main/public';

async function exists(p) {
  try {
    const st = await fs.stat(p);
    return st.size > 1000;
  } catch {
    return false;
  }
}

async function ensureAssetSet(subdir, ext) {
  const outDir = path.join(process.cwd(), 'public', subdir);
  await fs.mkdir(outDir, { recursive: true });
  const missing = [];
  for (const id of BIRD_IDS) {
    const filePath = path.join(outDir, `${id}.${ext}`);
    if (!(await exists(filePath))) {
      missing.push(id);
    }
  }
  if (missing.length === 0) {
    console.log(`All 20 ${subdir} assets already present in public/${subdir}/.`);
    return;
  }
  console.log(`Fetching ${missing.length} ${subdir} assets from GitHub repository...`);
  await Promise.all(
    missing.map(async (id) => {
      const url = `${RAW_BASE}/${subdir}/${id}.${ext}`;
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`Failed to fetch ${url}: ${res.status}`);
      }
      const buf = Buffer.from(await res.arrayBuffer());
      await fs.writeFile(path.join(outDir, `${id}.${ext}`), buf);
    })
  );
}

async function main() {
  await ensureAssetSet('birds', 'jpg');
  await ensureAssetSet('sounds', 'mp3');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
