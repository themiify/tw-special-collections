import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const target = process.argv[2];
if (!target) {
  console.error('Usage: node scripts/verify-component.mjs <component-name>');
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync('twilight-bundle.json', 'utf8'));
const component = manifest.components.find((c) => c.name === target);
if (!component) {
  console.error(`Component not found in manifest: ${target}`);
  process.exit(1);
}

const existing = manifest.components[0].fields.find((f) => f.id === 'items').value;

const vite = await import('vite');
const server = await vite.createServer({ server: { host: '127.0.0.1', port: 0 } });
await server.listen();
const origin = 'http://127.0.0.1:' + server.httpServer.address().port;
const browser = await chromium.launch({ channel: 'chrome', headless: true });

try {
  fs.mkdirSync('reviews', { recursive: true });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));

  await page.goto(`${origin}/tests/preview.html?name=${component.name}`);
  await page.waitForFunction(() => window.section?.shadowRoot);

  const layoutField = component.fields.find((f) => f.id === 'layout');
  const layouts = layoutField ? layoutField.options.map((o) => o.value) : ['default'];

  // Capture intermediate animation frame (~350ms after initial mount)
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForTimeout(350);
  await page.locator('main').screenshot({
    path: `reviews/${component.name}-mid-motion.png`,
  });

  for (const layout of layouts) {
    for (const [lang, dir] of [
      ['en', 'ltr'],
      ['ar', 'rtl'],
    ]) {
      for (const width of [390, 768, 1024, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        await page.evaluate(
          async ({ layout, lang, dir }) => {
            document.documentElement.lang = lang;
            document.documentElement.dir = dir;
            window.section.config = { layout };
            await window.section.updateComplete;
          },
          { layout, lang, dir },
        );
        // Wait for entrance GSAP timeline to settle
        await page.waitForTimeout(1400);

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth,
        );
        if (overflow) {
          throw new Error(`${component.name} overflow at ${layout} ${lang} ${width}`);
        }

        if (
          (width === 390 && lang === 'ar') ||
          (width === 1024 && lang === 'en') ||
          (width === 1440 && lang === 'en')
        ) {
          await page.evaluate(async () => {
            const imgs = [
              ...window.section.shadowRoot.querySelectorAll('img'),
            ];
            await Promise.all(
              imgs.map((i) => (i.complete ? i.decode().catch(() => {}) : Promise.resolve())),
            );
          });
          await page.locator('main').screenshot({
            path: `reviews/${component.name}-${layout}-${lang}-${width}.png`,
          });
        }
      }
    }
  }

  // Verify motion_enabled: false leaves everything visible
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.evaluate(async () => {
    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
    window.section.config = { motion_enabled: false };
    await window.section.updateComplete;
  });
  await page.waitForTimeout(100);
  const disabledState = await page.evaluate(() => {
    const sec = window.section.shadowRoot.querySelector('section');
    return {
      attr: sec?.getAttribute('data-motion'),
      opacity: sec ? getComputedStyle(sec).opacity : '0',
    };
  });
  if (disabledState.attr !== 'off' || disabledState.opacity !== '1') {
    throw new Error(`motion_enabled:false check failed: ${JSON.stringify(disabledState)}`);
  }

  if (errors.length) throw new Error(errors.join('\n'));
  await page.close();
  console.log(`${component.name} verified at 390, 768, 1024, 1440 in EN & AR + motion checks`);
} finally {
  await browser.close();
  await server.close();
}
