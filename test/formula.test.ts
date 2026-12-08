import assert from "node:assert/strict";
import { describe, test } from "node:test";
import {
  DEFAULT_PARAMS,
  defaultFormula,
  listVariants,
  renderFormula,
  type Variant,
} from "../src/formula.ts";
import { buildParams, parseArgs, run } from "../src/cli.ts";

describe("formula rendering", () => {
  test("default formula carries the proof gate and the banned list", () => {
    const text: string = defaultFormula("web");
    assert.match(text, /Proof gate/i);
    assert.match(text, /Definition of shipped/i);
    assert.match(text, /PROOF —/);
    for (const banned of ["`any`", "`as`", "@ts-ignore", "@ts-expect-error"]) {
      assert.ok(text.includes(banned), `formula must name ${banned} as banned`);
    }
    assert.match(text, /strict: true/);
  });

  test("every variant renders, is labelled, and differs from the others", () => {
    const variants: Variant[] = listVariants();
    assert.deepEqual(variants, ["web", "api", "cli"]);
    const rendered: string[] = variants.map((v: Variant) => defaultFormula(v));
    for (const [i] of variants.entries()) {
      assert.ok(rendered[i]?.includes(`Variant: `));
    }
    assert.ok(rendered[0]?.includes("Web app"));
    assert.ok(rendered[1]?.includes("API service"));
    assert.ok(rendered[2]?.includes("CLI tool"));
    assert.notEqual(rendered[0], rendered[1]);
    assert.notEqual(rendered[1], rendered[2]);
    assert.notEqual(rendered[0], rendered[2]);
  });

  test("parameters fill in; unfilled ones stay as placeholders", () => {
    const filled: string = renderFormula(
      { ...DEFAULT_PARAMS, projectName: "ShopBoard", stack: "Fastify" },
      "api",
    );
    assert.ok(filled.includes("ShopBoard"));
    assert.ok(filled.includes("Fastify"));
    assert.ok(!filled.includes("{{PROJECT_NAME}}"));
    assert.ok(!filled.includes("{{STACK}}"));
    const untouched: string = defaultFormula("cli");
    assert.ok(untouched.includes("{{PROJECT_NAME}}"));
    assert.ok(untouched.includes("{{STACK}}"));
  });

  test("rendering is deterministic", () => {
    assert.equal(defaultFormula("api"), defaultFormula("api"));
    assert.equal(
      renderFormula({ ...DEFAULT_PARAMS, projectName: "X" }, "web"),
      renderFormula({ ...DEFAULT_PARAMS, projectName: "X" }, "web"),
    );
  });

  test("variant section sits between the proof gate and the stuck section", () => {
    for (const v of listVariants()) {
      const text: string = defaultFormula(v);
      const proofAt: number = text.indexOf("## 7. Proof gate");
      const variantAt: number = text.indexOf("## 8. Variant:");
      const stuckAt: number = text.indexOf("## 9. When stuck");
      const doneAt: number = text.indexOf("## 10. Done checklist");
      assert.ok(proofAt >= 0 && variantAt > proofAt);
      assert.ok(stuckAt > variantAt && doneAt > stuckAt);
    }
  });

  test("each variant names its own proof commands", () => {
    for (const v of listVariants()) {
      const text: string = defaultFormula(v);
      assert.ok(text.includes("npm run typecheck"));
      assert.ok(text.includes("npm run lint"));
      assert.ok(text.includes("npm test"));
      assert.ok(text.includes("npm run build"));
    }
  });
});

describe("cli", () => {
  test("no arguments prints the web variant formula", () => {
    const out: string = run([]);
    assert.ok(out.includes("One-Shot TypeScript Prompt Formula"));
    assert.ok(out.includes("Variant: Web app"));
  });

  test("--list prints the three variants", () => {
    assert.equal(run(["--list"]), "web\napi\ncli\n");
  });

  test("--help prints usage", () => {
    assert.match(run(["--help"]), /Usage:/);
  });

  test("--variant selects the variant, --project and --stack fill in", () => {
    const out: string = run([
      "--variant",
      "api",
      "--project",
      "ShopBoard",
      "--stack",
      "Fastify",
    ]);
    assert.ok(out.includes("Variant: API service"));
    assert.ok(out.includes("ShopBoard"));
    assert.ok(out.includes("Fastify"));
  });

  test("unknown variant and unknown argument throw", () => {
    assert.throws(() => parseArgs(["--variant", "mobile"]), /unknown variant/);
    assert.throws(() => parseArgs(["--bogus"]), /unknown argument/);
    assert.throws(() => parseArgs(["--variant"]), /needs a value/);
  });

  test("buildParams keeps defaults unless overridden", () => {
    const opts = parseArgs(["--project", "Demo"]);
    const params = buildParams(opts);
    assert.equal(params.projectName, "Demo");
    assert.equal(params.stack, "{{STACK}}");
    assert.equal(params.entrypoint, "main.ts");
  });
});
