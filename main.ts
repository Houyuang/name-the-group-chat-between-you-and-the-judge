// Small Deno program whose only job is to emit the stored entry.
// The wording lives in a separate file beside this one, so the code
// stays generic and the text can be checked on its own.

// Build a file URL for entry.txt relative to this module, which
// keeps the lookup correct no matter where the caller runs from.
const entryLocation = new URL("./entry.txt", import.meta.url);

let payload: Uint8Array;
try {
  // Pull the file in as raw bytes rather than decoded text, so
  // whatever is stored is exactly what reaches the output.
  payload = await Deno.readFile(entryLocation);
} catch (problem) {
  const detail = problem instanceof Error ? problem.message : `${problem}`;
  console.error(`Could not load entry.txt next to main.ts: ${detail}`);
  Deno.exit(1);
}

// Send the untouched bytes straight to standard output.
await Deno.stdout.write(payload);
