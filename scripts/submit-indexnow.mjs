#!/usr/bin/env node
/**
 * Manual IndexNow helper. Not wired into npm run build or CI.
 * Run only after John Mark Rankins merges the Release 1C PR and verifies the live key file.
 *
 * Usage:
 *   node scripts/submit-indexnow.mjs
 *   node scripts/submit-indexnow.mjs --sitemap https://ammunitionmedia.ai/sitemap-0.xml
 */

const INDEXNOW_KEY = 'fb2042022ac3e3af91653da33cfcb99c';
const HOST = 'ammunitionmedia.ai';
const KEY_LOCATION = `https://${HOST}/${INDEXNOW_KEY}.txt`;
const DEFAULT_SITEMAP = `https://${HOST}/sitemap-0.xml`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

function argValue(flag, fallback) {
  const index = process.argv.indexOf(flag);
  if (index === -1 || !process.argv[index + 1]) return fallback;
  return process.argv[index + 1];
}

function extractLocs(xml) {
  return [...xml.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/gi)].map((match) => match[1].trim());
}

async function main() {
  const sitemapUrl = argValue('--sitemap', DEFAULT_SITEMAP);
  const sitemapResponse = await fetch(sitemapUrl);
  if (!sitemapResponse.ok) {
    throw new Error(`Failed to fetch sitemap ${sitemapUrl}: HTTP ${sitemapResponse.status}`);
  }

  const xml = await sitemapResponse.text();
  const urlList = extractLocs(xml).filter((url) => url.startsWith(`https://${HOST}/`));
  if (!urlList.length) {
    throw new Error(`No ${HOST} URLs found in ${sitemapUrl}`);
  }

  const payload = {
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  const body = await response.text();
  console.log(`IndexNow HTTP ${response.status}`);
  console.log(`Submitted ${urlList.length} URLs from ${sitemapUrl}`);
  if (body) console.log(body);
  if (!response.ok) process.exit(1);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
