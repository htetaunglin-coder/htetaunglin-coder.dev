// Checks what AI agents get from a running site: Markdown on request, a Markdown
// 404, text in the raw HTML, and live links in llms.txt. Mirrors the Is Agentic
// checks (https://ora.ai/methodology).
//
//   pnpm build && pnpm start, then: pnpm agents:check [base URL]
// biome-ignore-all lint/suspicious/noMisplacedAssertion: a script, not a test suite; this repo has no test runner
import assert from "node:assert/strict";

const BASE = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const MISSING_PATH = "/this-page-does-not-exist";
const BROWSER_ACCEPT =
  "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8";
/** Ora gives full credit above 5%. The gap leaves room for new markup. */
const MIN_TEXT_PERCENT = 5.5;
const MIN_PAGE_CHARS = 500;
const COMMA = /,\s*/;
const WHEN_TO_USE = /^## When to use/m;
const ABOUT_LINK = /\]\((https?:\/\/[^)]+\/about)\)/;
const LINKS = /\]\((https?:\/\/[^)]+)\)/g;
const HEADINGS = /<h([1-6])\b/g;

const checks = {
  "home page is Markdown when Markdown ranks first": async () => {
    for (const accept of [
      "text/markdown",
      "text/markdown, text/html, */*",
      "text/html;q=0.8, text/markdown;q=1.0",
    ]) {
      const { headers, body, status } = await get("/", accept);
      assert.equal(status, 200, accept);
      assertMarkdown(headers, accept);
      assert.ok(body.startsWith("# "), accept);
    }
  },

  "home page is HTML for browsers and for clients that rank HTML first":
    async () => {
      for (const accept of [
        BROWSER_ACCEPT,
        "text/html",
        "*/*",
        "text/markdown;q=0, text/html",
        "text/html, text/markdown;q=0.5",
        "text/markdown;charset=utf-8;q=0.5, text/html",
      ]) {
        const { headers, status } = await get("/", accept);
        assert.equal(status, 200, accept);
        assertType(headers, "text/html", accept);
        assert.ok(varyOf(headers).includes("rsc"), accept);
      }
    },

  "missing page is a 404 in the format the client asked for": async () => {
    const markdown = await get(MISSING_PATH, "text/markdown");
    assert.equal(markdown.status, 404);
    assertMarkdown(markdown.headers);
    assert.ok(markdown.body.includes("/llms.txt"));
    assert.ok(markdown.body.includes("/sitemap.xml"));

    const html = await get(MISSING_PATH, BROWSER_ACCEPT);
    assert.equal(html.status, 404);
    assertType(html.headers, "text/html");
  },

  "pages and files without a Markdown version still answer": async () => {
    for (const [path, type] of [
      ["/about", "text/html"],
      ["/projects", "text/html"],
      ["/projects/mijnui", "text/html"],
      ["/blog/resources", "text/html"],
      ["/llms.txt", "text/plain"],
      ["/robots.txt", "text/plain"],
      ["/HTET_AUNG_LIN_RESUME.pdf", "application/pdf"],
    ]) {
      const { headers, status } = await get(
        path,
        "text/markdown, text/html, */*"
      );
      assert.equal(status, 200, path);
      assertType(headers, type, path);
    }
  },

  "home page text is not buried in markup": async () => {
    const { body } = await get("/", "text/html");
    const { text, percent, headings } = readHtml(body);
    assert.ok(text.length > MIN_PAGE_CHARS, `${text.length} characters`);
    assert.ok(percent >= MIN_TEXT_PERCENT, `${percent.toFixed(2)}% text`);
    assert.equal(headings[0], 1, "starts with an H1");
    for (const [index, level] of headings.entries()) {
      const previous = headings[index - 1] ?? 0;
      assert.ok(level <= previous + 1, `H${previous} is followed by H${level}`);
    }
    return `${text.length} characters, ${percent.toFixed(1)}% text`;
  },

  "about, contact and privacy have real content": async () => {
    for (const path of ["/about", "/contact", "/privacy"]) {
      const { body, status } = await get(path, "text/html");
      assert.equal(status, 200, path);
      const { text } = readHtml(body);
      assert.ok(text.length >= MIN_PAGE_CHARS, `${path}: ${text.length}`);
    }
  },

  "llms.txt says when to use the site, and its links work": async () => {
    const { body, headers } = await get("/llms.txt");
    assertType(headers, "text/plain");
    assert.match(body, WHEN_TO_USE);

    // Links carry the build's own origin, so only the path is checked here.
    const { origin } = new URL(body.match(ABOUT_LINK)[1]);
    const paths = [...body.matchAll(LINKS)]
      .map(([, url]) => new URL(url))
      .filter((url) => url.origin === origin)
      .map((url) => url.pathname);
    const results = await Promise.all(
      paths.map(async (path) => [path, (await get(path)).status])
    );
    assert.deepEqual(
      results.filter(([, status]) => status !== 200),
      []
    );
    return `${paths.length} links`;
  },

  "sitemap lists contact and privacy": async () => {
    const { body } = await get("/sitemap.xml");
    assert.ok(body.includes("/contact</loc>"));
    assert.ok(body.includes("/privacy</loc>"));
  },
};

let failed = 0;
for (const [name, check] of Object.entries(checks)) {
  try {
    const detail = await check();
    console.log(`ok    ${name}${detail ? ` (${detail})` : ""}`);
  } catch (error) {
    failed += 1;
    console.error(`FAIL  ${name}\n      ${error.message}`);
  }
}
process.exitCode = failed > 0 ? 1 : 0;

async function get(path, accept = "*/*") {
  const response = await fetch(BASE + path, { headers: { accept } });
  return {
    status: response.status,
    headers: response.headers,
    body: await response.text(),
  };
}

function assertMarkdown(headers, message) {
  assertType(headers, "text/markdown", message);
  assert.ok(varyOf(headers).includes("accept"), message);
}

function assertType(headers, type, message) {
  assert.equal(headers.get("content-type").split(";")[0], type, message);
}

/** Whole names, so `Accept-Encoding` does not count as `Accept`. */
function varyOf(headers) {
  return (headers.get("vary") ?? "").toLowerCase().split(COMMA);
}

/** Text against markup, after scripts, styles and page chrome are removed. */
function readHtml(html) {
  const markup = html
    .replace(/<(script|style|noscript)\b.*?<\/\1>/gs, "")
    .replace(/<(head|header|nav|footer)\b.*?<\/\1>/gs, "");
  const text = markup
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return {
    text,
    percent: (100 * text.length) / markup.length,
    headings: [...markup.matchAll(HEADINGS)].map(([, level]) => Number(level)),
  };
}
