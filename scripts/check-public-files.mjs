// Fails when a file headed for the public site or repo carries something it shouldn't:
// photo metadata (GPS, camera, AI prompts), a secret, or invisible characters that could hide
// instructions from a human reviewer.
//
//   node scripts/check-public-files.mjs         # check
//   node scripts/check-public-files.mjs --fix   # also strip image metadata (pixels are untouched)
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const fix = process.argv.includes("--fix");
const problems = [];

/** Keeps colour profiles and pixel data; drops EXIF, XMP, IPTC and comments. */
function stripJpeg(data) {
  const kept = [data.subarray(0, 2)];
  let at = 2;
  while (at < data.length && data[at] === 0xff) {
    const marker = data[at + 1];
    if (marker === 0xff) { at += 1; continue; }
    if (marker === 0xda) break;
    const end = at + 2 + data.readUInt16BE(at + 2);
    const segment = data.subarray(at, end);
    const isMetadata = marker === 0xe1 || marker === 0xed || marker === 0xfe;
    if (isMetadata) {
      const orientation = marker === 0xe1 ? exifOrientation(segment) : 1;
      if (orientation > 1) kept.push(orientationSegment(orientation));
    } else kept.push(segment);
    at = end;
  }
  kept.push(data.subarray(at));
  return Buffer.concat(kept);
}

/** Browsers rotate phone photos from this tag, so it is the one EXIF field worth keeping. */
function exifOrientation(segment) {
  if (segment.toString("latin1", 4, 10) !== "Exif\0\0") return 1;
  const tiff = segment.subarray(10);
  const little = tiff.toString("latin1", 0, 2) === "II";
  const u16 = (i) => (little ? tiff.readUInt16LE(i) : tiff.readUInt16BE(i));
  const start = little ? tiff.readUInt32LE(4) : tiff.readUInt32BE(4);
  for (let n = 0; n < u16(start); n += 1) {
    if (u16(start + 2 + n * 12) === 0x0112) return u16(start + 2 + n * 12 + 8);
  }
  return 1;
}

function orientationSegment(value) {
  const body = Buffer.from("457869660000" + "4d4d002a00000008" + "0001" + "01120003000000010000" + "0000" + "00000000", "hex");
  body.writeUInt16BE(value, 24);
  const head = Buffer.from([0xff, 0xe1, 0, 0]);
  head.writeUInt16BE(body.length + 2, 2);
  return Buffer.concat([head, body]);
}

function stripPng(data) {
  const kept = [data.subarray(0, 8)];
  for (let at = 8; at + 12 <= data.length;) {
    const end = at + 12 + data.readUInt32BE(at);
    if (!["tEXt", "zTXt", "iTXt", "eXIf", "tIME"].includes(data.toString("latin1", at + 4, at + 8))) kept.push(data.subarray(at, end));
    at = end;
  }
  return Buffer.concat(kept);
}

function stripWebp(data) {
  const chunks = [];
  for (let at = 12; at + 8 <= data.length;) {
    const size = data.readUInt32LE(at + 4);
    const end = at + 8 + size + (size % 2);
    const type = data.toString("latin1", at, at + 4);
    if (type !== "EXIF" && type !== "XMP ") {
      const chunk = Buffer.from(data.subarray(at, end));
      if (type === "VP8X") chunk[8] &= ~0x0c;
      chunks.push(chunk);
    }
    at = end;
  }
  const body = Buffer.concat(chunks);
  const head = Buffer.from(data.subarray(0, 12));
  head.writeUInt32LE(body.length + 4, 4);
  return Buffer.concat([head, body]);
}

/** Uses the real format: some files carry the wrong extension. */
function strip(data) {
  if (data[0] === 0xff && data[1] === 0xd8) return stripJpeg(data);
  if (data.toString("latin1", 1, 4) === "PNG") return stripPng(data);
  if (data.toString("latin1", 8, 12) === "WEBP") return stripWebp(data);
  return data;
}

const secrets = /AIza[\w-]{35}|gh[pousr]_[A-Za-z0-9]{36}|github_pat_\w{40,}|sk-(?:ant|proj)-[\w-]{20,}|sk_live_\w{16,}|AKIA[0-9A-Z]{16}|vercel_blob_rw_\w{20,}|xox[bp]-[\w-]{20,}|-----BEGIN [A-Z ]*PRIVATE KEY-----/;
const invisible = /[\u200b\u200e\u200f\u202a-\u202e\u2060-\u2069\u{e0000}-\u{e007f}]/u;

// Tracked files plus new ones that aren't ignored, so a local run sees what a commit would add.
const files = execFileSync("git", ["ls-files", "-z", "--cached", "--others", "--exclude-standard"], { encoding: "utf8", maxBuffer: 1 << 26 })
  .split("\0").filter(Boolean);

let fixed = 0;
for (const file of new Set(files)) {
  let data;
  try { data = readFileSync(file); } catch { continue; } // deleted but not committed yet
  if (file.startsWith("public/") && /\.(jpe?g|png|webp)$/i.test(file)) {
    const clean = strip(data);
    if (clean.length !== data.length) {
      if (fix) { writeFileSync(file, clean); fixed += 1; }
      else problems.push(`${file}: contains image metadata. Run node scripts/check-public-files.mjs --fix`);
    }
  } else if (/\.(tsx?|mjs|jsx?|json|md|ya?ml|txt|css|svg|html|sh|py|example)$|\/?\.[a-z]+ignore$/i.test(file)) {
    const text = data.toString("utf8");
    text.split("\n").forEach((line, index) => {
      if (secrets.test(line)) problems.push(`${file}:${index + 1}: looks like a secret`);
      if (invisible.test(line)) problems.push(`${file}:${index + 1}: contains an invisible character`);
    });
  }
}

if (fixed) console.log(`Removed metadata from ${fixed} images.`);
if (problems.length) {
  console.error(problems.join("\n"));
  process.exitCode = 1;
} else console.log(`Checked ${files.length} files: no metadata, secrets or invisible characters.`);
