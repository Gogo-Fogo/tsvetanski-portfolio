// Run against the local production build, just like scripts/ui-snapshots/sweep.mjs.
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { basename } from "node:path";

const base = process.env.GRAPH_BASE_URL || "http://127.0.0.1:3000";
const manifest = JSON.parse(await readFile(new URL("../src/app/media/files.json", import.meta.url), "utf8"));
const directory = new URL("../showcase-media/", import.meta.url);
const publicFiles = await readdir(new URL("../public/", import.meta.url), { recursive: true });
const publicDirectory = new URL("../public/", import.meta.url);
const localNames = new Set(await readdir(directory));
for (const file of Object.values(manifest)) {
  assert(localNames.has(file), "Download the local copy of " + file);
}

async function check(path, status, headers = {}, method = "GET") {
  const response = await fetch(base + path, { method, headers, redirect: "manual" });
  assert.equal(response.status, status, `${method} ${path} with ${JSON.stringify(headers)} returned ${response.status}, expected ${status}`);
  return response;
}

for (const [id, file] of Object.entries(manifest)) {
  assert.equal(file, basename(file));
  const path = "/media/" + id;
  const kind = file.endsWith(".mp4") ? "video" : "image";
  const embed = { "sec-fetch-dest": kind, "sec-fetch-site": "same-origin" };
  const bytes = await readFile(new URL(file, directory));
  for (const publicFile of publicFiles.filter((name) => basename(name) === file)) {
    const publicBytes = await readFile(new URL(publicFile.replaceAll("\\", "/"), publicDirectory));
    assert(!publicBytes.equals(bytes), `Remove the public copy at ${publicFile}`);
  }

  await check(path, 404);
  await check(path, 404, { ...embed, "sec-fetch-dest": "document", referer: base + "/projects" });
  await check(path, 404, { ...embed, "sec-fetch-site": "cross-site" });
  const head = await check(path, 200, embed, "HEAD");
  assert(head.headers.get("content-type")?.startsWith(kind + "/"), path);
  // Next 16.5 drops Content-Length from streamed responses. Players take the size from Content-Range.
  const length = head.headers.get("content-length");
  if (length !== null) assert.equal(length, String(bytes.length), path);
  assert.equal(head.headers.get("content-disposition"), "inline", path);
  assert.match(head.headers.get("cache-control") || "", /no-store/, path);

  // Exercise the initial probe, suffix and open-ended seek without transferring whole videos.
  for (const [range, start, end] of [
    ["0-1", 0, 1],
    ["-16", bytes.length - 16, bytes.length - 1],
    [`${bytes.length - 5}-`, bytes.length - 5, bytes.length - 1],
  ]) {
    const part = await check(path, 206, { ...embed, range: "bytes=" + range });
    assert.equal(part.headers.get("content-range"), `bytes ${start}-${end}/${bytes.length}`, path);
    assert.deepEqual(Buffer.from(await part.arrayBuffer()), bytes.subarray(start, end + 1), path);
  }
  await check(path, 416, { ...embed, range: `bytes=${bytes.length}-` });
}

await check("/media/unlisted", 404, { "sec-fetch-dest": "image", "sec-fetch-site": "same-origin" });
const image = Object.keys(manifest).find((id) => !manifest[id].endsWith(".mp4"));
await check(`/_next/image?url=%2Fmedia%2F${image}&w=640&q=75`, 400);
console.log(`Checked ${Object.keys(manifest).length} embedded media files and direct URL restrictions.`);
