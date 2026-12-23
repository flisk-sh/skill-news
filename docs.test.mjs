import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const html = readFileSync(new URL("./docs/index.html", import.meta.url), "utf8");
const SHEET = '<link rel="stylesheet" href="https://flisk.si/assets/fonts/flisk-sans.css?v=1">';

test("the page loads the Flisk Sans stylesheet before its own styles", () => {
	assert.ok(html.includes(SHEET));
	assert.ok(html.indexOf(SHEET) < html.indexOf("<style>"));
});

test("the page sets Flisk Sans first, with headline weight and tracking", () => {
	assert.match(html, /font:400 16px\/1\.6 "Flisk Sans",system-ui/);
	assert.match(html, /h1, h2, h3 \{ font-weight:450; letter-spacing:-0\.016em; \}/);
	assert.doesNotMatch(html, /fonts\.googleapis|fonts\.gstatic/);
});

test("the footer says GitHub receives the visitor's IP address", () => {
	assert.match(html, /Flisk Sans from GitHub \(raw\.githubusercontent\.com, stylesheet from flisk\.si\), so GitHub receives your IP address/);
});
