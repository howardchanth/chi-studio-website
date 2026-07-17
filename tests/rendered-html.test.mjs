import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const output = new URL("../out/index.html", import.meta.url);

test("exports the CHI Studio homepage", async () => {
  const html = await readFile(output, "utf8");

  assert.match(html, /CHI Studio \| Architecture Consulting &amp; Drawings/i);
  assert.match(html, /Clear ideas\./i);
  assert.match(html, /Precise drawings\./i);
  assert.match(html, /id="services"/i);
  assert.match(html, /id="process"/i);
  assert.match(html, /id="capabilities"/i);
  assert.match(html, /id="studio"/i);
  assert.match(html, /id="faq"/i);
  assert.match(html, /id="contact"/i);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
});
