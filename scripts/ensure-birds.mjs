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

const OUT_DIR = path.join(process.cwd(), 'public', 'birds');
const RAW_BASE =
  'https://raw.githubusercontent.com/royalson64/ynp-bird-training/main/public/birds';

async function exists(p) {
  try {
    const st = await fs.stat(p);
    return st.size > 1000;
  } catch {
    return false;
  }
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  const missing = [];
  for (const id of BIRD_IDS) {
    const filePath = path.join(OUT_DIR, `${id}.jpg`);
    if (!(await exists(filePath))) {
      missing.push(id);
    }
  }
  if (missing.length === 0) {
    console.log('All 20 bird photographs already present in public/birds/.');
    return;
  }
  console.log(`Fetching ${missing.length} bird photographs from GitHub repository...`);
  await Promise.all(
    missing.map(async (id) => {
      const url = `${RAW_BASE}/${id}.jpg`;
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`Failed to fetch ${url}: ${res.status}`);
      }
      const buf = Buffer.from(await res.arrayBuffer());
      await fs.writeFile(path.join(OUT_DIR, `${id}.jpg`), buf);
    })
  );
  console.log('Fetched all bird photographs into public/birds/.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
