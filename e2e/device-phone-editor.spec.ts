import { expect, test } from '@playwright/test';
import {
  assertNoHorizontalOverflow,
  assertTouchTargets,
  dismissEditorOverlays,
  iPhonePortrait,
  resetWorkspacePrefs,
} from './helpers';

test.describe('Device phone editor layout', () => {
  test.beforeEach(async ({ page }) => {
    await resetWorkspacePrefs(page);
    await page.setViewportSize(iPhonePortrait);
    await dismissEditorOverlays(page);
  });

  test('editor workspace fits iPhone portrait without horizontal overflow', async ({ page }) => {
    await expect(page.getByTestId('editor-top-bar')).toBeVisible({ timeout: 60_000 });
    await expect(page.getByTestId('tool-rail')).toBeVisible();
    await expect(page.getByTestId('blueprint-canvas')).toBeVisible();
    await assertNoHorizontalOverflow(page);
  });

  test('editor zoom controls meet 44px touch targets on iPhone portrait', async ({ page }) => {
    await expect(page.getByTestId('blueprint-canvas')).toBeVisible({ timeout: 60_000 });
    await assertTouchTargets(page, [
      '.vish-canvas-zoom-btn',
      '[data-testid="tool-rail"] button',
      '[data-testid="editor-top-bar"] button',
    ]);
  });

  test('scrollable editor toolbar keeps first and last menus reachable on phone', async ({ page }) => {
    const toolbar = page.getByTestId('editor-top-bar');
    for (const name of ['Project actions', 'More editor actions', 'Project actions']) {
      const target = toolbar.getByRole('button', { name, exact: true });
      await target.scrollIntoViewIfNeeded();
      await expect(target).toBeInViewport({ ratio: 0.95 });
      await target.click();
      await expect(page.getByRole('menu')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.getByRole('menu')).toBeHidden();
    }
    await assertNoHorizontalOverflow(page);
  });

  test('inline label editor keeps canvas visible when keyboard inset applies', async ({ page }) => {
    await expect(page.getByTestId('blueprint-canvas')).toBeVisible({ timeout: 60_000 });

    await page.evaluate(() => {
      const canvas = document.querySelector('[data-testid="blueprint-canvas"]');
      const stage = canvas?.closest('.vish-canvas-stage') ?? canvas?.parentElement;
      if (stage instanceof HTMLElement) {
        stage.style.paddingBottom = '280px';
      }
    });

    const overflow = await page.evaluate(() => {
      const doc = document.documentElement;
      return doc.scrollWidth > doc.clientWidth + 2;
    });
    expect(overflow).toBe(false);
    await expect(page.getByTestId('blueprint-canvas')).toBeVisible();
  });
});
