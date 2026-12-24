// Paw still raised, total denial.
// A cat beside a toppled mug, one paw still in the air, wearing an
// expression of complete innocence while coffee spreads across the table.
// This program validates the bundled JPEG (magic bytes, size, frame
// dimensions) and copies it unchanged to the harness output slot.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const LIMIT = 1024 * 1024; // 1 MiB ceiling for the entry image

function fail(message: string): never {
  console.error(`cat-mug-innocent: ${message}`);
  process.exit(1);
}

// Walk JPEG marker segments until a Start-Of-Frame marker reveals the size.
function frameSize(buf: Buffer): { width: number; height: number } {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) {
    fail("entry.jpg does not start with the JPEG SOI magic bytes");
  }
  let offset = 2;
  while (offset + 4 <= buf.length) {
    if (buf[offset] !== 0xff) fail(`lost JPEG marker sync at byte ${offset}`);
    const marker = buf[offset + 1];
    // Standalone markers carry no length field.
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      offset += 2;
      continue;
    }
    const segLen = buf.readUInt16BE(offset + 2);
    if (segLen < 2) fail("corrupt JPEG segment length");
    const isSof =
      marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
    if (isSof) {
      const height = buf.readUInt16BE(offset + 5);
      const width = buf.readUInt16BE(offset + 7);
      return { width, height };
    }
    if (marker === 0xda) break; // scan data begins; no frame header found
    offset += 2 + segLen;
  }
  return fail("no JPEG frame header (SOF marker) found");
}

const image = readFileSync(join(here, "entry.jpg"));
if (image.length === 0) fail("entry.jpg is empty");
if (image.length > LIMIT) fail(`entry.jpg is ${image.length} bytes, over the 1 MiB limit`);
const { width, height } = frameSize(image);
if (width !== 1024 || height !== 1024) {
  fail(`expected a 1024x1024 frame, got ${width}x${height}`);
}

// Prefer the harness output directory; fall back to a local one for dev runs.
let destination = "/output/entry.png";
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync(destination, image);
} catch {
  destination = join(here, "output", "entry.png");
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, image);
}
console.log(
  `Paw still raised, total denial: ${width}x${height} JPEG, ${image.length} bytes -> ${destination}`,
);
