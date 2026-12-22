import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { ReadableStream as WebStream } from 'node:stream/web';
import media from '../files.json';

// Only web copies in this list can be served. The request never supplies a filesystem path.
const files = new Map(Object.entries(media));
const mime: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
};

const policy = {
  'Cache-Control': 'private, no-store',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'X-Content-Type-Options': 'nosniff',
  'X-Robots-Tag': 'noindex, noimageindex',
};

// Discourage direct visits and off-site embeds. This is not authentication or copy protection.
function isEmbed(request: Request, kind: 'image' | 'video') {
  const site = request.headers.get('sec-fetch-site');
  const destination = request.headers.get('sec-fetch-dest');
  if (site && site !== 'same-origin') return false;
  if (destination && destination !== kind) return false;
  if (request.headers.get('sec-fetch-mode') === 'navigate') return false;
  if (site && destination) return true;

  // Older media players can omit Fetch Metadata. Require a same-host page in that case.
  const referrer = request.headers.get('referer');
  if (!referrer) return false;
  try {
    const url = new URL(referrer);
    return url.host === request.headers.get('host') && !url.pathname.startsWith('/media/');
  } catch {
    return false;
  }
}

// Native video players use single byte ranges for seeking, including Safari's short probe.
function byteRange(range: string, size: number) {
  const match = /^bytes=(\d*)-(\d*)$/i.exec(range);
  if (!match || (!match[1] && !match[2])) return null;
  const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  return start <= end && start < size ? { start, end } : null;
}

export async function GET(request: Request, { params }: RouteContext<'/media/[asset]'>) {
  const file = files.get((await params).asset);
  const type = file && mime[extname(file)];
  if (!file || !type || !isEmbed(request, type === 'video/mp4' ? 'video' : 'image')) {
    return new Response(null, { status: 404, headers: policy });
  }

  const path = join(process.cwd(), 'showcase-media', file);
  const { size } = await stat(path);
  const range = request.headers.get('range');
  const bytes = range ? byteRange(range, size) : { start: 0, end: size - 1 };
  if (!bytes) {
    return new Response(null, {
      status: 416,
      headers: { ...policy, 'Content-Range': `bytes */${size}` },
    });
  }

  // Pull through the file's async iterator. A cancelled seek must stop reading before
  // another chunk can be enqueued into the closed response.
  const stream = request.method === 'HEAD'
    ? null
    : WebStream.from(createReadStream(path, bytes)) as ReadableStream<Uint8Array>;

  return new Response(stream, {
    status: range ? 206 : 200,
    headers: {
      ...policy,
      'Content-Type': type,
      'Content-Disposition': 'inline',
      'Accept-Ranges': 'bytes',
      'Content-Length': String(bytes.end - bytes.start + 1),
      ...(range ? { 'Content-Range': `bytes ${bytes.start}-${bytes.end}/${size}` } : {}),
    },
  });
}
