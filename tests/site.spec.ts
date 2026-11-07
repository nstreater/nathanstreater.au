import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';

const PAGES = [
  { path: '/', h1: /I lead Design and Product/ },
  { path: '/work', h1: /Where I've worked/ },
  { path: '/life', h1: /Life, mostly through a/ },
  { path: '/life/japan-2026', h1: /Japan 2026/ },
  { path: '/contact', h1: /Let's jam/ },
];

const isDesktop = (page: Page) => (page.viewportSize()?.width ?? 0) >= 720;

// Which element has focus. (toBeFocused() reports "inactive" when parallel workers' windows
// aren't the active one, so check document.activeElement directly.)
const focused = (page: Page, selector: string) =>
  expect.poll(() => page.evaluate((s) => document.activeElement?.matches(s) ?? false, selector)).toBe(true);

// Load a page and scroll through it so lazy images are in place.
async function open(page: Page, path: string) {
  const res = await page.goto(path);
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 30));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForLoadState('networkidle');
  return res;
}

test.describe('every page', () => {
  for (const p of PAGES) {
    test(`${p.path} loads cleanly, is accessible and looks right`, async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

      const res = await open(page, p.path);
      expect(res?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveText(p.h1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://nathanstreater.au${p.path === '/' ? '/' : p.path}`);
      expect(errors, 'console errors').toEqual([]);

      const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      expect(axe.violations.map((v) => `${v.id}: ${v.nodes.length}`), 'axe violations').toEqual([]);

      // No sideways scroll at any width
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);

      // Visual snapshot. The Japan gallery is very long, so only its first screen is compared.
      const name = `${p.path === '/' ? 'home' : p.path.slice(1).replace('/', '-')}.png`;
      await expect(page).toHaveScreenshot(name, {
        fullPage: p.path !== '/life/japan-2026',
        mask: [page.locator('.ink')],
      });
    });
  }

  test('404 page', async ({ page }) => {
    const res = await page.goto('/this-does-not-exist');
    expect(res?.status()).toBe(404);
    await expect(page.locator('h1')).toHaveText('This page has gone for a surf.');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
    await expect(page.locator('.ways-out a')).toHaveCount(4);
  });
});

test.describe('navigation', () => {
  test('nav links move between pages and mark the current one', async ({ page }) => {
    await page.goto('/');
    for (const [label, path] of [['Work', '/work'], ['Life', '/life'], ['Contact', '/contact'], ['Home', '/']]) {
      await page.locator('.pill a', { hasText: label }).click();
      await expect(page).toHaveURL(new RegExp(`${path === '/' ? '/$' : path}$`));
      await expect(page.locator('.pill a[aria-current="page"]')).toHaveText(label);
    }
  });

  test('Japan 2026 highlights Life in the nav', async ({ page }) => {
    await page.goto('/life/japan-2026');
    await expect(page.locator('.pill a[aria-current="page"]')).toHaveText('Life');
  });

  test('theme choice sticks after reload', async ({ page }) => {
    await page.goto('/');
    if (isDesktop(page)) {
      await page.locator('.theme-btn').click();
    } else {
      await page.locator('.more').click();
    }
    await page.locator('[data-theme-choice="dark"]').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });

  test('Agent view shows the page as Markdown', async ({ page }) => {
    await page.goto('/work');
    if (!isDesktop(page)) await page.locator('.more').click();
    await page.locator('.seg button[data-view="agent"]').click();
    await expect(page.locator('.agent pre')).toContainText('# Work');
    await expect(page.locator('main.human')).toBeHidden();
  });

  test('Escape closes the mobile menu and returns focus', async ({ page }) => {
    test.skip(isDesktop(page), 'mobile menu only');
    await page.goto('/');
    await page.locator('.more').focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('.more')).toHaveAttribute('aria-expanded', 'true');
    // Opening from the keyboard moves focus into the menu
    await focused(page, '.panel .seg button[aria-pressed="true"]');
    await page.keyboard.press('Escape');
    await expect(page.locator('.more')).toHaveAttribute('aria-expanded', 'false');
    await focused(page, '.more');
  });
});

test.describe('home', () => {
  test('Currently links open in a new tab', async ({ page }) => {
    await page.goto('/');
    const links = page.locator('.now-list a');
    await expect(links).toHaveCount(4);
    for (const l of await links.all()) {
      await expect(l).toHaveAttribute('target', '_blank');
      await expect(l).toHaveAttribute('rel', /noopener/);
    }
  });

  test('has Person structured data', async ({ page }) => {
    await page.goto('/');
    const json = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? '{}');
    expect(json['@type']).toBe('Person');
    expect(json.name).toBe('Nathan Streater');
  });
});

test.describe('contact form', () => {
  test('empty submit flags every required field', async ({ page }) => {
    await page.goto('/contact');
    await page.locator('.send').click();
    for (const id of ['f-name', 'f-email', 'f-msg']) {
      await expect(page.locator(`#${id}`)).toHaveAttribute('aria-invalid', 'true');
      await expect(page.locator(`#${id}-err`)).toBeVisible();
    }
    await focused(page, '#f-name');
  });

  test('a malformed email gets its own message', async ({ page }) => {
    await page.goto('/contact');
    await page.fill('#f-name', 'Sam');
    await page.fill('#f-email', 'not-an-email');
    await page.fill('#f-msg', 'Hello');
    await page.locator('.send').click();
    await expect(page.locator('#f-email-err')).toHaveText("That email address doesn't look right. Check it and try again.");
  });

  test('a successful send shows the confirmation', async ({ page }) => {
    await page.route('**/', (r) => (r.request().method() === 'POST' ? r.fulfill({ status: 200, body: 'ok' }) : r.continue()));
    await page.goto('/contact');
    await page.fill('#f-name', 'Sam');
    await page.fill('#f-email', 'sam@example.com');
    await page.fill('#f-msg', 'Keen to chat about a panel.');
    await page.locator('.send').click();
    await expect(page.locator('.sent')).toBeVisible();
    await focused(page, '.sent');
    await expect(page.locator('form.form')).toBeHidden();
    await page.locator('.again').click();
    await focused(page, '#f-name');
  });

  test('a failed send keeps the message and says so', async ({ page }) => {
    await page.route('**/', (r) => (r.request().method() === 'POST' ? r.fulfill({ status: 500 }) : r.continue()));
    await page.goto('/contact');
    await page.fill('#f-name', 'Sam');
    await page.fill('#f-email', 'sam@example.com');
    await page.fill('#f-msg', 'Hi');
    await page.locator('.send').click();
    await expect(page.locator('.status')).toHaveText("That didn't send. Try again, or message me on LinkedIn.");
    await expect(page.locator('#f-msg')).toHaveValue('Hi');
  });
});

test('security headers are configured for Netlify', () => {
  const headers = readFileSync('public/_headers', 'utf8');
  for (const h of ['Content-Security-Policy', 'Strict-Transport-Security', 'X-Content-Type-Options', 'Referrer-Policy']) {
    expect(headers).toContain(h);
  }
});
