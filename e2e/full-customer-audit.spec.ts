import { expect, test, type Page } from '@playwright/test';
import {
  desktopLandscape,
  dismissEditorOverlays,
  expect3DPreviewPane,
  iPadLandscape,
  iPadPortrait,
  iPhoneLandscape,
  iPhonePortrait,
  loadSampleProject,
  openExportDialog,
  resetWorkspacePrefs,
} from './helpers';
import { assertNoHorizontalOverflow, assertTouchTargets } from './deviceTouchTargets';

const deviceMatrix = [
  ['desktop', desktopLandscape],
  ['ipad-landscape', iPadLandscape],
  ['ipad-portrait', iPadPortrait],
  ['phone-portrait', iPhonePortrait],
  ['phone-landscape', iPhoneLandscape],
] as const;

// Current AuthLoginCard contract (same as e2e/auth-private-routes.spec.ts):
// Google SSO primary + optional Supabase one-time email link. Still no password
// login and no local-workspace bypass.
async function expectGoogleAndEmailLinkAuth(page: Page) {
  await expect(page.getByTestId('auth-page')).toBeVisible({ timeout: 30_000 });
  const googleSso = page.getByTestId('google-sso-button');
  await expect(googleSso).toBeVisible({ timeout: 15_000 });
  await expect(googleSso).toHaveText(/continue with google sso/i);
  await expect(
    page.getByText(/sign in with google sso or request a secure one-time email link through supabase/i),
  ).toBeVisible();
  await expect(page.getByTestId('email-magic-link-button')).toBeVisible();
  await expect(page.locator('input[type="email"]')).toHaveCount(1);
  await expect(page.locator('input[type="password"]')).toHaveCount(0);
  await expect(page.getByText(/enter local workspace/i)).toHaveCount(0);
}

test.describe('full real-customer device audit', () => {
  test.setTimeout(120_000);

  for (const [deviceName, viewport] of deviceMatrix) {
    test(`auth offers Google SSO and email link and is layout-safe on ${deviceName}`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.goto('/auth', { waitUntil: 'domcontentloaded' });
      await expectGoogleAndEmailLinkAuth(page);
      await assertNoHorizontalOverflow(page);
      await assertTouchTargets(page, ['button', 'a.touch-target'], viewport.width < 700 ? 42 : 44);
    });
  }

  for (const [deviceName, viewport] of [
    ['desktop', desktopLandscape],
    ['ipad-landscape', iPadLandscape],
    ['ipad-portrait', iPadPortrait],
  ] as const) {
    test(`editor controls, sample load, export, and 3D preview work on ${deviceName}`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await resetWorkspacePrefs(page);
      await dismissEditorOverlays(page);
      await expect(page.getByTestId('editor-top-bar')).toBeVisible({ timeout: 60_000 });
      await loadSampleProject(page);
      await expect(page.getByTestId('blueprint-canvas')).toBeVisible({ timeout: 30_000 });

      const rail = page.getByTestId('tool-rail');
      for (const tool of ['Wall', 'Door', 'Window', 'Room']) {
        const button = rail.getByRole('button', { name: tool });
        await expect(button).toBeVisible({ timeout: 10_000 });
        await button.click({ force: true });
        await expect(button).toHaveAttribute('aria-pressed', 'true');
      }

      await page.getByRole('button', { name: /toggle 3d view/i }).click({ force: true });
      await expect3DPreviewPane(page);

      await openExportDialog(page);
      await expect(page.getByRole('dialog')).toBeVisible({ timeout: 15_000 });
      await page.keyboard.press('Escape');

      await assertNoHorizontalOverflow(page);
    });
  }

  for (const [deviceName, viewport] of [
    ['desktop', desktopLandscape],
    ['ipad-landscape', iPadLandscape],
    ['ipad-portrait', iPadPortrait],
  ] as const) {
    test(`lite recovery editor gives working 2D and 3D on ${deviceName}`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.goto('/editor-lite', { waitUntil: 'domcontentloaded' });
      await expect(page.getByTestId('lite-editor-page')).toBeVisible({ timeout: 60_000 });
      await expect(page.getByTestId('lite-blueprint-canvas')).toBeVisible({ timeout: 20_000 });
      await expect(page.getByTestId('lite-3d-pane')).toBeVisible({ timeout: 30_000 });
      for (const tool of ['Select', 'Wall', 'Door', 'Window', 'Pan', 'Delete']) {
        const button = page.getByRole('button', { name: tool });
        await expect(button).toBeVisible({ timeout: 10_000 });
        await button.click({ force: true });
      }
      await expect(page.getByRole('button', { name: /export json/i })).toBeVisible();
      const commandBar = page.getByTestId('workspace-command-bar');
      const names = [/open command palette/i, /end session/i];
      if (!(await commandBar.getByTestId('workspace-route-strip').isVisible())) {
        names.push(/open navigation/i);
      }
      for (const name of names) {
        const action = commandBar.getByRole('button', { name });
        await expect(action).toBeVisible();
        await expect(action).toBeInViewport({ ratio: 1 });
        const box = await action.boundingBox();
        expect(box?.width ?? 0).toBeGreaterThanOrEqual(44);
        expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
      }
      await assertNoHorizontalOverflow(page);
      await assertTouchTargets(page, ['button', 'a.touch-target'], 44);
    });
  }
});
