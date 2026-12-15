import { test, expect } from '@playwright/test';

test.describe('Click Actions Variants', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('file:///C:/Users/admin/Downloads/playwright_actions_gauntlet.html');
  });
  test('TC_001 - Single Click Action', async ({ page }) => {
    const CK001 = page.locator('#assertion-list li', { hasText: 'Single click() triggered' });
    await expect(CK001).toContainText('TODO');

    const CL01 = page.locator('#topic-matrix').getByRole('button', { name: 'click()', exact: true });
    await expect(CL01).toContainText('click()');

    await page.locator('#btn-single-click').click();
    await expect(page.locator('#status-single')).toHaveText('✓ Clicked');

    const row01 = page.locator('#assertion-list li', { hasText: 'Single click() triggered' });
    await expect(row01).toContainText('PASS');

    const Checklist01 = page.locator('#topic-matrix').getByRole('button', { name: '✓ click()', exact: true });
    await expect(Checklist01).toContainText('✓ click()');

    await expect (page.locator('#event-log-stream')).toContainText('[click()] Single click captured on #btn-single-click');
  });
  test('TC_002 - Double Click Action', async ({ page }) => {
    const CK002 = page.locator('#assertion-list li', { hasText: 'Double click() triggered' });
    await expect(CK002).toContainText('TODO');

    const CL02 = page.locator('#topic-matrix').getByRole('button', { name: 'dblclick()', exact: true });
    await expect(CL02).toContainText('dblclick()');

    await page.locator('#btn-dbl-click').dblclick();
    await expect(page.locator('#status-dbl')).toHaveText('✓ DblClicked');

    const row02 = page.locator('#assertion-list li', { hasText: 'Double click() triggered' });
    await expect(row02).toContainText('PASS');

    const Checklist02 = page.locator('#topic-matrix').getByRole('button', { name: '✓ dblclick()', exact: true });
    await expect(Checklist02).toContainText('✓ dblclick()');

    await expect (page.locator('#event-log-stream')).toContainText('[dblclick()] Double click captured on #btn-dbl-click');
  });
  test('TC_003 - Right Click Action', async ({ page }) => {
    const CK003 = page.locator('#assertion-list li', { hasText: 'Right-click, Shift+click & (120,55) coordinate click' });
    await expect(CK003).toContainText('TODO');

    const CL03 = page.locator('#topic-matrix').getByRole('button', { name: '✓ Right click '});
    await expect(CL03).toContainText('✓ Right click');

    await page.locator('#btn-right-click').click({ button: 'right' });
    await expect(page.locator('#status-right')).toHaveText('✓ RightClicked');

    const row03 = page.locator('#assertion-list li', { hasText: 'Right-click, Shift+click & (120,55) coordinate click' });
    await expect(row03).toContainText('TODO');

    const Checklist03 = page.locator('#topic-matrix').getByRole('button', { name: "✓ Right click (button: 'right')", exact: true });
    await expect(Checklist03).toContainText("✓ Right click (button: 'right')");

    await expect (page.locator('#event-log-stream')).toContainText('[rightclick()] Right click captured on #btn-right-click');
  });
})

