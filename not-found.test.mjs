import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const read = (file) => readFileSync(new URL(file, import.meta.url), "utf8");

// wrangler.toml asks for the "404-page": without docs/404.html a wrong address answers with a bare message.
test("a wrong address has a page with the shared header and a way back", () => {
	assert.match(read("./wrangler.toml"), /not_found_handling = "404-page"/);
	const html = read("./docs/404.html");
	assert.ok(html.includes('<script src="https://flisk.si/assets/bar.js" defer></script>'));
	assert.match(html, /<a [^>]*href="\/">Go to the front page<\/a>/);
	assert.match(html, /<meta name="robots" content="noindex">/);
});

// SonarCloud failed main when this page repeated the front page's styles: a block of ten lines is counted as a copy.
test("the page does not copy ten lines in a row from the front page", () => {
	const lines = (file) => read(file).split("\n").map((line) => line.trim());
	const front = lines("./docs/index.html").join("\n");
	const page = lines("./docs/404.html");
	const copied = page.findIndex((_, i) => i + 10 <= page.length && front.includes(page.slice(i, i + 10).join("\n")));
	assert.equal(copied, -1, `docs/404.html copies from docs/index.html, starting at line ${copied + 1}`);
});
