import fs from 'node:fs';
import path from 'node:path';
import { After, Before, Status, setDefaultTimeout, type ITestCaseHookParameter } from '@cucumber/cucumber';
import { chromium, type BrowserContextOptions } from '@playwright/test';
import type { CustomWorld } from '../support/world.js';

setDefaultTimeout(30 * 1000);

const outputFolders = ['screenshots', 'videos', 'traces'];
for (const folder of outputFolders) {
  fs.mkdirSync(path.join(process.cwd(), folder), { recursive: true });
}

function hasPlaywrightFfmpeg(): boolean {
  const homeDir = process.env.HOME || process.env.USERPROFILE || '';
  const cacheDirs = [
    path.join(homeDir, 'Library', 'Caches', 'ms-playwright'),
    path.join(homeDir, 'AppData', 'Local', 'ms-playwright')
  ];

  for (const cacheDir of cacheDirs) {
    if (!fs.existsSync(cacheDir)) continue;

    for (const entry of fs.readdirSync(cacheDir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const browserCache = path.join(cacheDir, entry.name);
      if (
        fs.existsSync(path.join(browserCache, 'ffmpeg-mac')) ||
        fs.existsSync(path.join(browserCache, 'ffmpeg-win32-x64.exe')) ||
        fs.existsSync(path.join(browserCache, 'ffmpeg-linux-x64'))
      ) {
        return true;
      }
    }
  }

  return false;
}

Before(async function (this: CustomWorld): Promise<void> {
  this.browser = await chromium.launch({
    headless: false,
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  });

  const contextOptions: BrowserContextOptions = {};
  if (hasPlaywrightFfmpeg()) {
    contextOptions.recordVideo = { dir: path.join(process.cwd(), 'videos') };
  } else {
    console.warn('Playwright ffmpeg is unavailable; video capture is skipped.');
  }

  this.context = await this.browser.newContext(contextOptions);
  await this.context.tracing.start({ screenshots: true, snapshots: true, sources: true });
  this.page = await this.context.newPage();
  this.initializePages();
});

After(async function (
  this: CustomWorld,
  scenario: ITestCaseHookParameter
): Promise<void> {
  const scenarioName = (scenario.pickle?.name || 'scenario')
    .replace(/[^a-zA-Z0-9-_ ]/g, '')
    .replace(/\s+/g, '_');
  const status = scenario.result?.status || Status.PASSED;

  if (this.page && status === Status.FAILED) {
    await this.page.screenshot({
      path: path.join(process.cwd(), 'screenshots', `${Date.now()}_${scenarioName}.png`),
      fullPage: true
    });
  }

  if (this.context) {
    const tracePath = path.join(process.cwd(), 'traces', `${Date.now()}_${scenarioName}.zip`);
    await this.context.tracing.stop({ path: tracePath });
    await this.context.close();
  }

  if (this.browser) {
    await this.browser.close();
  }
});