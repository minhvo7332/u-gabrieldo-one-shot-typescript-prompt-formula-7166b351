/**
 * Entrypoint: print the One-Shot TypeScript Prompt Formula.
 *
 * Run: node main.ts [--variant web|api|cli] [--stack <name>] ...
 * With no arguments it prints the web variant to stdout and exits 0.
 */

import { run } from "./src/cli.ts";

try {
  process.stdout.write(run(process.argv.slice(2)));
} catch (error: unknown) {
  const message: string =
    error instanceof Error ? error.message : "unknown error";
  process.stderr.write(`formula: ${message}\n`);
  process.exit(2);
}
