// Runs before `next build`. The videos and stills behind /media stay out of this public repo:
// they live in a private Vercel Blob store and are copied into showcase-media/ for each build.
// Upload a new file with:
//   npx vercel blob put showcase-media/<file> --access private --pathname showcase-media/<file>
import { createWriteStream } from "node:fs";
import { mkdir, readFile, rename, stat } from "node:fs/promises";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { get } from "@vercel/blob";

const manifest = JSON.parse(await readFile(new URL("../src/app/media/files.json", import.meta.url), "utf8"));
const directory = new URL("../showcase-media/", import.meta.url);
await mkdir(directory, { recursive: true });

const missing = [];
for (const file of Object.values(manifest)) {
  if (!(await stat(new URL(file, directory)).catch(() => null))) missing.push(file);
}

if (missing.length && !process.env.VERCEL && !process.env.BLOB_READ_WRITE_TOKEN) {
  console.warn(`${missing.length} showcase files are missing. Pages still build, but those videos and stills won't load.`);
} else {
  // A missing file stops a Vercel build, so the last working deployment stays live.
  for (const file of missing) {
    const blob = await get(`showcase-media/${file}`, { access: "private" });
    if (!blob?.stream) throw new Error(`${file} is not in the private Blob store`);
    const partial = new URL(`${file}.part`, directory);
    await pipeline(Readable.fromWeb(blob.stream), createWriteStream(partial));
    const { size } = await stat(partial);
    if (size !== blob.blob.size) throw new Error(`${file} is incomplete: ${size} of ${blob.blob.size} bytes`);
    await rename(partial, new URL(file, directory));
  }
  console.log(`Showcase media ready: ${missing.length} fetched, ${Object.keys(manifest).length - missing.length} already here.`);
}
