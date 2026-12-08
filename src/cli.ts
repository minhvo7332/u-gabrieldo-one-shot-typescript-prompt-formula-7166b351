/**
 * CLI for the One-Shot TypeScript Prompt Formula.
 *
 * Usage:
 *   node main.ts [--variant web|api|cli] [--stack <name>]
 *                [--project <name>] [--entrypoint <file>]
 *                [--out <file>] [--list] [--help]
 *
 * With no arguments it prints the web variant with placeholder parameters.
 * Output is deterministic: the same arguments always print the same text.
 */

import { writeFileSync } from "node:fs";
import {
  DEFAULT_PARAMS,
  listVariants,
  renderFormula,
  type FormulaParams,
  type Variant,
} from "./formula.ts";

export const USAGE: string = [
  "formula — print the One-Shot TypeScript Prompt Formula",
  "",
  "Usage:",
  "  node main.ts [--variant web|api|cli] [--stack <name>]",
  "              [--project <name>] [--entrypoint <file>]",
  "              [--out <file>] [--list] [--help]",
  "",
  "Options:",
  "  --variant <name>      Formula variant: web (default), api, cli",
  "  --stack <name>        Stack name, e.g. 'React + Vite' or 'Fastify'",
  "  --project <name>      Project name the formula is written for",
  "  --entrypoint <file>   Entry point file, default main.ts",
  "  --out <file>          Write the formula to a file instead of stdout",
  "  --list                List the available variants and exit",
  "  --help                Show this help and exit",
].join("\n");

export interface CliOptions {
  entrypoint: string | undefined;
  help: boolean;
  list: boolean;
  out: string | undefined;
  project: string | undefined;
  stack: string | undefined;
  variant: Variant;
}

export function isVariant(value: string): value is Variant {
  return value === "web" || value === "api" || value === "cli";
}

function fail(message: string): never {
  throw new Error(message);
}

export function parseArgs(argv: readonly string[]): CliOptions {
  const opts: CliOptions = {
    entrypoint: undefined,
    help: false,
    list: false,
    out: undefined,
    project: undefined,
    stack: undefined,
    variant: "web",
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg: string | undefined = argv[i];
    if (arg === "--help") {
      opts.help = true;
    } else if (arg === "--list") {
      opts.list = true;
    } else if (arg === "--variant" || arg === "--stack" || arg === "--project" || arg === "--entrypoint" || arg === "--out") {
      const value: string | undefined = argv[i + 1];
      if (value === undefined || value.startsWith("--")) {
        fail(`${arg} needs a value`);
      }
      i += 1;
      if (arg === "--variant") {
        if (!isVariant(value)) {
          fail(`unknown variant: ${value} (expected web, api, or cli)`);
        }
        opts.variant = value;
      } else if (arg === "--stack") {
        opts.stack = value;
      } else if (arg === "--project") {
        opts.project = value;
      } else if (arg === "--entrypoint") {
        opts.entrypoint = value;
      } else {
        opts.out = value;
      }
    } else {
      fail(`unknown argument: ${arg}`);
    }
  }
  return opts;
}

export function buildParams(opts: CliOptions): FormulaParams {
  const params: FormulaParams = { ...DEFAULT_PARAMS };
  if (opts.project !== undefined) {
    params.projectName = opts.project;
  }
  if (opts.stack !== undefined) {
    params.stack = opts.stack;
  }
  if (opts.entrypoint !== undefined) {
    params.entrypoint = opts.entrypoint;
  }
  return params;
}

export function run(argv: readonly string[]): string {
  const opts: CliOptions = parseArgs(argv);
  if (opts.help) {
    return `${USAGE}\n`;
  }
  if (opts.list) {
    return `${listVariants().join("\n")}\n`;
  }
  const text: string = renderFormula(buildParams(opts), opts.variant);
  if (opts.out !== undefined) {
    writeFileSync(opts.out, text, "utf8");
    return `Wrote ${opts.out}\n`;
  }
  return text;
}
