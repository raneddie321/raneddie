import { readImage } from '@/lib/content-store';

/** Images uploaded in the Studio. Each address is unique and never changes, so the CDN keeps it for a year. */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[a-z0-9.-]{1,160}$/.test(id)) return new Response('Not found', { status: 404 });
  const image = await readImage(id).catch(() => undefined);
  if (image === undefined) return new Response('Temporarily unavailable', { status: 503, headers: { 'Cache-Control': 'no-store' } });
  if (!image) return new Response('Not found', { status: 404, headers: { 'Cache-Control': 'no-store' } });
  return new Response(new Uint8Array(image.data), {
    headers: {
      'Content-Type': image.type,
      'Cache-Control': 'public, max-age=31536000, s-maxage=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
      // An SVG opened directly can never run scripts on raneddie.com.
      'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; img-src data:; sandbox",
    },
  });
}
