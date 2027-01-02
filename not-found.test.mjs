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
