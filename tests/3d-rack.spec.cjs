const { test, expect } = require('@playwright/test');

const products = [
  { id: 'tee', title: 'The White Tee', size: 'S' },
  { id: 'longsleeve', title: 'The Navy Longsleeve', size: 'M' },
  { id: 'hoodie', title: 'The Grey Clover Hoodie', size: 'L' },
  { id: 'cap', title: 'The Forest Cap', size: 'One Size' },
];

test('four real STOUT GLB garments load and work in the interactive rack', async ({ page }) => {
  test.setTimeout(240_000);
  const jsErrors = [];
  const modelResponses = [];
  page.on('pageerror', error => jsErrors.push(error.message));
  page.on('response', response => {
    if (/\.glb(?:\?|$)/i.test(response.url())) {
      modelResponses.push({ url: response.url(), status: response.status(), contentType: response.headers()['content-type'] || '' });
    }
  });

  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('http://127.0.0.1:4173/', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof window.__STOUT_TEST__ === 'object', null, { timeout: 20_000 }).catch(() => {
    throw new Error('3D module did not initialise. Browser errors: ' + jsErrors.join(' | '));
  });
  await expect.poll(async () => page.locator('#statusText').innerText(), { timeout: 60_000 })
    .not.toMatch(/^LOADING 3D COLLECTION/i);
  const loadStatus = await page.locator('#statusText').innerText();
  expect(loadStatus, 'all four Hunyuan GLB assets must load: ' + loadStatus).toContain('4 TRUE 3D GARMENTS LOADED');

  const initial = await page.evaluate(() => window.__STOUT_TEST__.getState());
  expect(initial.loadedCount).toBe(4);
  expect(initial.models).toHaveLength(4);
  for (const model of initial.models) {
    expect(model.loaded, `${model.id} should have a loaded GLB`).toBeTruthy();
    expect(model.meshCount, `${model.id} should contain mesh geometry`).toBeGreaterThan(0);
    expect(model.vertexCount, `${model.id} should contain vertices`).toBeGreaterThan(100);
    expect(model.dimensions.y, `${model.id} should have positive height`).toBeGreaterThan(0);
  }
  expect(modelResponses).toHaveLength(4);
  expect(modelResponses.every(response => response.status === 200)).toBeTruthy();
  await page.screenshot({ path: 'test-results/stout-rack-desktop.png', fullPage: true });

  for (const product of products) {
    let point = await page.evaluate(id => window.__STOUT_TEST__.screenPoint(id), product.id);
    expect(point, `${product.id} should be in the camera view`).not.toBeNull();
    await page.mouse.move(point.x, point.y);
    await expect.poll(async () => page.evaluate(() => window.__STOUT_TEST__.getState().activeId)).toBe(product.id);
    await page.waitForTimeout(650);
    point = await page.evaluate(id => window.__STOUT_TEST__.screenPoint(id), product.id);
    await page.mouse.click(point.x, point.y);
    await expect(page.locator('#productPanel')).toHaveClass(/open/);
    await expect(page.locator('#panelTitle')).toHaveText(product.title);

    await page.locator('[data-view="back"]').click();
    expect(await page.evaluate(id => window.__STOUT_TEST__.getState().models.find(m => m.id === id).targetYaw, product.id)).toBeCloseTo(Math.PI, 3);
    await page.locator('[data-view="front"]').click();
    expect(await page.evaluate(id => window.__STOUT_TEST__.getState().models.find(m => m.id === id).targetYaw, product.id)).toBeCloseTo(0, 3);
    point = await page.evaluate(id => window.__STOUT_TEST__.screenPoint(id), product.id);
    await page.mouse.move(point.x, point.y);
    await page.mouse.down();
    await page.mouse.move(point.x + 80, point.y + 12, { steps: 8 });
    await page.mouse.up();
    expect(await page.evaluate(id => window.__STOUT_TEST__.getState().models.find(m => m.id === id).targetYaw, product.id)).toBeGreaterThan(0.5);

    const sizeButton = page.getByRole('button', { name: product.size, exact: true });
    await sizeButton.click();
    await expect(page.locator('#addToBag')).toBeEnabled();
    await page.locator('#addToBag').click();
    expect(await page.evaluate(() => window.__STOUT_TEST__.getState().bagCount)).toBe(products.indexOf(product) + 1);
    await page.locator('#closeProduct').click();
    await expect(page.locator('#productPanel')).not.toHaveClass(/open/);
  }

  await page.locator('#bagOpen').click();
  await expect(page.locator('#bagDrawer')).toHaveClass(/open/);
  await expect(page.locator('#bagCount')).toHaveText('4');
  await expect(page.locator('#bagItems .bag-item')).toHaveCount(4);
  await page.locator('#bagClose').click();
  await expect(page.locator('#bagDrawer')).not.toHaveClass(/open/);
  await expect(page.locator('#bagDrawer')).toHaveAttribute('aria-hidden', 'true');

  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await page.waitForTimeout(500);
  const mobile = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    bodyWidth: document.documentElement.scrollWidth,
    rackClient: document.querySelector('#rackViewport').clientWidth,
    rackScroll: document.querySelector('#rackViewport').scrollWidth,
    canvasWidth: document.querySelector('#rackCanvas').getBoundingClientRect().width,
  }));
  expect(mobile.bodyWidth).toBeLessThanOrEqual(mobile.viewport + 1);
  expect(mobile.rackScroll).toBeGreaterThan(mobile.rackClient);
  await page.screenshot({ path: 'test-results/stout-rack-mobile.png', fullPage: false });

  expect(jsErrors, 'there should be no uncaught JavaScript errors').toEqual([]);
});