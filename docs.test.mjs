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

test("the page loads the shared Flisk header", () => {
	assert.ok(html.includes('<script src="https://flisk.si/assets/bar.js" defer></script>'));
});

test("the footer says the header counts visits and can keep cookies", () => {
	assert.match(html, /The Flisk header counts visits with Flisk Analytics/);
	assert.match(html, /keeps your choice of look and pinned or recent tools in cookies/);
});

test("the title names Flisk", () => {
	assert.match(html, /<title>[^<]*Flisk/);
});

test("a shared link shows a large preview image", () => {
	for (const tag of [
		'<meta property="og:title" content="Flisk skill-news: new Claude Code skills, weekly">',
		'<meta property="og:url" content="https://skill-news.flisk.si/">',
		'<meta property="og:image" content="https://skill-news.flisk.si/og.png">',
		'<meta name="twitter:card" content="summary_large_image">',
	]) assert.ok(html.includes(tag), tag);
	assert.match(html, /<meta property="og:description" content="[^"]+">/);
});

test("the preview image is a 1200x630 PNG under 600 KB", () => {
	const png = readFileSync(new URL("./docs/og.png", import.meta.url));
	assert.equal(png.toString("latin1", 1, 4), "PNG");
	assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
	assert.ok(png.length < 600 * 1024);
});

test("the sitemap lists the page and robots.txt names the sitemap", () => {
	const read = (file) => readFileSync(new URL(`./docs/${file}`, import.meta.url), "utf8");
	assert.deepEqual(Array.from(read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1]), ["https://skill-news.flisk.si/"]);
	assert.match(read("robots.txt"), /^Sitemap: https:\/\/skill-news\.flisk\.si\/sitemap\.xml$/m);
});

test("the list on the page is the feed this repository writes, put in as text", () => {
	assert.ok(html.includes('var FEED = "https://raw.githubusercontent.com/flisk-sh/skill-news/main/feed.xml"'));
	assert.doesNotMatch(html, /innerHTML|insertAdjacentHTML/);
	const feed = readFileSync(new URL("./feed.xml", import.meta.url), "utf8");
	assert.match(feed, /<item><title>[^<]+ \| [\w.-]+\/[\w.-]+<\/title><link>https:\/\/github\.com\//);
});

test("the site deploys to its own address and leaves out the files that are not pages", () => {
	const read = (file) => readFileSync(new URL(`./${file}`, import.meta.url), "utf8");
	assert.match(read("wrangler.toml"), /pattern = "skill-news\.flisk\.si", custom_domain = true/);
	assert.match(read(".github/workflows/deploy.yml"), /url: https:\/\/skill-news\.flisk\.si$/m);
	assert.deepEqual(read("docs/.assetsignore").trim().split("\n"), ["CNAME", "gel.json", "adr"]);
});
