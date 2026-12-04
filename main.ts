// Emit the contents of entry.txt exactly as they are stored, byte for byte.
//
// The grading harness launches this file with `node main.ts` on
// Node 22, so the implementation relies solely on modules that
// ship with that runtime — no dependencies and no build step.

import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Derive the folder containing this script from its own module
// URL. Resolving relative to the script (rather than to whatever
// directory the process was started from) guarantees we find the
// entry file that sits alongside main.ts.
const here = dirname(fileURLToPath(import.meta.url));
const target = join(here, "entry.txt");

try {
  // Pull the file in as an untouched buffer so that no decoding,
  // trimming, or newline handling can alter its bytes.
  const bytes = await readFile(target);
  // Forward that buffer to standard output without adding
  // anything before or after it.
  process.stdout.write(bytes);
} catch (failure) {
  // On failure stdout stays empty; the explanation goes to
  // standard error and the process reports failure explicitly.
  const reason =
    failure instanceof Error ? failure.message : String(failure);
  process.stderr.write(`could not read ${target}: ${reason}\n`);
  process.exit(1);
}
