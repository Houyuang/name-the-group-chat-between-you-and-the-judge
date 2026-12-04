// Prints the neighbouring entry file exactly as stored.
//
// The server starts this program with `node main.ts`, so everything
// here sticks to what Node 22 ships out of the box: no runtime-specific
// globals, no packages to fetch, nothing to install.

import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// Anchor the lookup to this script's own location. The caller's
// working directory is not trustworthy — the entry file lives
// beside main.ts, wherever the pair happens to be checked out.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const entryPath = join(scriptDir, "entry.txt");

try {
  // Read bytes, not text, so nothing gets decoded, trimmed, or
  // re-encoded on the way through. Whatever sits in entry.txt is
  // precisely what the reader of this program should receive.
  const rawBytes = await readFile(entryPath);
  // Hand the buffer straight to stdout: no extra newline, no banner,
  // no trailing decoration of any kind.
  process.stdout.write(rawBytes);
} catch (err) {
  // Failure path: keep stdout clean, explain the problem on stderr,
  // and signal the failure through the exit code.
  const detail = err instanceof Error ? err.message : String(err);
  process.stderr.write(
    `main.ts: unable to read the entry file at ${entryPath}: ${detail}\n`,
  );
  process.exitCode = 1;
}
