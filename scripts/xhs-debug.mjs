// Debug probe — log everything about the failed mount
import puppeteer from 'puppeteer-core';
const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: 'new',
  args: ['--no-sandbox', '--use-gl=swiftshader'],
});
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  // log everything
  page.on('console', (m) => console.log(`[CONSOLE ${m.type()}] ${m.text()}`));
  page.on('pageerror', (e) => console.log(`[PAGE ERROR] ${e.message}`));
  await page.goto('http://localhost:8123/index.html', { waitUntil: 'networkidle0', timeout: 10000 }).catch((e) => console.log('goto err:', e.message));
  await new Promise((r) => setTimeout(r, 2000));
  // dump body structure
  const html = await page.evaluate(() => document.body.outerHTML.substring(0, 2000));
  console.log('\n=== body (first 2000 chars) ===');
  console.log(html);
} finally { await browser.close(); }