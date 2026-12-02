import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer';
import { preview } from 'vite';
import { publicSitemapRoutes } from '../src/router/routePaths.js';

const frontendRoot = fileURLToPath(new URL('../', import.meta.url));
const distDirectory = path.resolve(frontendRoot, 'dist');
const previewServer = await preview({
  configFile: path.resolve(frontendRoot, 'vite.config.js'),
  preview: {
    host: '127.0.0.1',
    port: 0,
  },
});

let browser;

try {
  const [baseUrl] = previewServer.resolvedUrls.local;
  if (!baseUrl) {
    throw new Error('Vite preview did not provide a local URL for prerendering.');
  }

  browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();
  page.setDefaultNavigationTimeout(15_000);

  for (const route of publicSitemapRoutes) {
    await page.goto(new URL(route, baseUrl).href, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#root > *');
    await page.evaluate(
      () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
    );

    const html = await page.content();
    const outputPath = route === '/'
      ? path.join(distDirectory, 'index.html')
      : path.join(distDirectory, route.slice(1), 'index.html');

    await mkdir(path.dirname(outputPath), { recursive: true });
    await writeFile(outputPath, html);
    console.log(`Prerendered ${route}`);
  }
} finally {
  if (browser) {
    await browser.close();
  }
  await new Promise((resolve, reject) => {
    previewServer.httpServer.close((error) => (error ? reject(error) : resolve()));
  });
}
