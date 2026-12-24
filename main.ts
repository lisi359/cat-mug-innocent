// The Cat Clearly Did Not Knock Over That Mug: one square picture.
// entry.jpg (1024x1024) tells the gag in one glance: a chubby
// orange tabby sitting bolt upright beside the tipped mug, coffee
// dripping off the counter edge, one paw still raised, droplets on
// its whiskers, wearing total denial. The gate takes a whole PNG
// or JPEG at /output/entry.png, so this program validates the
// shipped JPEG (magic bytes, size cap, frame dimensions) and
// copies its bytes there unchanged, run after run. The picture was
// generated for this entry and checked by eye before shipping.
// Revised in a fresh session: validation wording tightened, the
// shipped picture and its denial unchanged.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.jpg");
const bytes = readFileSync(source);

const wholeJpeg =
  bytes.length > 4 &&
  bytes[0] === 0xff && bytes[1] === 0xd8 &&
  bytes[bytes.length - 2] === 0xff && bytes[bytes.length - 1] === 0xd9;
if (!wholeJpeg) throw new Error(`entry.jpg is not a whole JPEG (${bytes.length} bytes)`);
if (bytes.length > 1_048_576) {
  throw new Error(`entry.jpg is ${bytes.length} bytes, over the 1 MiB gate cap`);
}

// Read the frame size from the JPEG start-of-frame segment so the
// 1024x1024 requirement is checked, not assumed from the filename.
function jpegSize(buf: Buffer): { width: number; height: number } {
  let i = 2;
  while (i + 9 < buf.length) {
    if (buf[i] !== 0xff) break;
    const marker = buf[i + 1];
    const length = buf.readUInt16BE(i + 2);
    const isFrame = marker >= 0xc0 && marker <= 0xcf &&
      marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
    if (isFrame) {
      return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
    }
    i += 2 + length;
  }
  throw new Error("entry.jpg has no JPEG start-of-frame segment");
}

const { width, height } = jpegSize(bytes);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.jpg is ${width}x${height}, not the gate's 1024x1024`);
}

let dest = "/output/entry.png";
try {
  mkdirSync("/output", { recursive: true });
  copyFileSync(source, dest);
} catch {
  dest = join(process.cwd(), "output", "entry.png");
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(source, dest);
}
console.log(`innocent cat (${width}x${height} JPEG, ${bytes.length} bytes) -> ${dest}`);
