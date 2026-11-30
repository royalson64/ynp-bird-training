import { NextRequest, NextResponse } from 'next/server';

// Dynamic fallback route modeled on royalson64/plumage:
// Resolves top-voted research-grade bird audio on iNaturalist by scientific name.
export async function GET(req: NextRequest) {
  const sci = req.nextUrl.searchParams.get('sci');
  if (!sci) {
    return NextResponse.json({ error: 'missing sci' }, { status: 400 });
  }

  try {
    const taxaRes = await fetch(
      `https://api.inaturalist.org/v1/taxa?q=${encodeURIComponent(sci)}&rank=species&per_page=1`,
      { signal: AbortSignal.timeout(8000) }
    );
    const taxa = await taxaRes.json();
    const taxonId = taxa.results?.[0]?.id;
    if (!taxonId) return NextResponse.json({ found: false });

    const obsRes = await fetch(
      `https://api.inaturalist.org/v1/observations?taxon_id=${taxonId}&sounds=true&quality_grade=research&order_by=votes&per_page=5`,
      { signal: AbortSignal.timeout(8000) }
    );
    const obs = await obsRes.json();
    for (const o of obs.results || []) {
      const s = (o.sounds || [])[0];
      const url = s?.file_url || s?.url;
      if (url) {
        return NextResponse.json({
          found: true,
          url,
          attribution: s.attribution || '',
          source: 'iNaturalist',
          pageUrl: `https://www.inaturalist.org/observations/${o.id}`,
        });
      }
    }
    return NextResponse.json({ found: false });
  } catch {
    return NextResponse.json({ found: false });
  }
}
