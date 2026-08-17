import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const indexHtml = await readFile(new URL("../public/index.html", import.meta.url), "utf8");
const workerSource = await readFile(new URL("../src/index.ts", import.meta.url), "utf8");

test("strona zawiera wszystkie docelowe adresy aplikacji", () => {
  assert.match(indexHtml, /https:\/\/base64-pdf-decoder\.danekplct\.workers\.dev/);
  assert.match(indexHtml, /https:\/\/my-release-tracker\.danekplct\.workers\.dev/);
  assert.match(indexHtml, /https:\/\/my-budget\.danekplct\.workers\.dev/);
  assert.equal((indexHtml.match(/<article class="app-card/g) ?? []).length, 3);
});

test("strona ma podstawową semantykę i język polski", () => {
  assert.match(indexHtml, /<html lang="pl"/);
  assert.equal((indexHtml.match(/<h1/g) ?? []).length, 1);
  assert.match(indexHtml, /<main/);
  assert.match(indexHtml, /aria-label="Motyw kolorystyczny"/);
});

test("strona ma uproszczony nagłówek i licznik aktywnych aplikacji", () => {
  assert.match(indexHtml, /<h1>App hub<\/h1>/);
  assert.match(indexHtml, /3 aktywne aplikacje/);
  assert.doesNotMatch(indexHtml, /Wybierz, czego potrzebujesz/);
  assert.doesNotMatch(indexHtml, /<footer[\s>]/);
});

test("skrypty i style są zewnętrzne dla ścisłego CSP", () => {
  assert.doesNotMatch(indexHtml, /<style[\s>]/);
  assert.doesNotMatch(indexHtml, /<script(?![^>]+src=)[^>]*>/);
  assert.match(workerSource, /script-src 'self'/);
  assert.match(workerSource, /style-src 'self'/);
  assert.doesNotMatch(workerSource, /unsafe-inline|unsafe-eval/);
});

test("Worker ustawia wymagane nagłówki bezpieczeństwa", () => {
  for (const header of [
    "Content-Security-Policy",
    "Permissions-Policy",
    "Referrer-Policy",
    "Strict-Transport-Security",
    "X-Content-Type-Options",
    "X-Frame-Options"
  ]) {
    assert.match(workerSource, new RegExp(header));
  }
});
