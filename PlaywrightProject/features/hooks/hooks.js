import fs from 'node:fs';
import path from 'node:path';
import { Before, After, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium } from 'playwright';

setDefaultTimeout(30 * 1000);

const outputFolders = ['screenshots', 'videos', 'traces'];

for (const folder of outputFolders) {
    fs.mkdirSync(path.join(process.cwd(), folder), { recursive: true });
}

function hasPlaywrightFfmpeg() {
    const homeDir = process.env.HOME || process.env.USERPROFILE || '';
    const cacheDirs = [
        path.join(homeDir, 'Library', 'Caches', 'ms-playwright'),
        path.join(homeDir, 'AppData', 'Local', 'ms-playwright')
    ];

    for (const cacheDir of cacheDirs) {
        if (!fs.existsSync(cacheDir)) continue;

        const entries = fs.readdirSync(cacheDir, { withFileTypes: true });
        for (const entry of entries) {
            if (!entry.isDirectory()) continue;

            const ffmpegMac = path.join(cacheDir, entry.name, 'ffmpeg-mac');
            const ffmpegWin = path.join(cacheDir, entry.name, 'ffmpeg-win32-x64.exe');
            const ffmpegLinux = path.join(cacheDir, entry.name, 'ffmpeg-linux-x64');

            if (
                fs.existsSync(ffmpegMac) ||
                fs.existsSync(ffmpegWin) ||
                fs.existsSync(ffmpegLinux)
            ) {
                return true;
            }
        }
    }

    return false;
}

Before(async function () {
    this.browser = await chromium.launch({
        headless: false,
        executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
    });

    const contextOptions = {};
    if (hasPlaywrightFfmpeg()) {
        contextOptions.recordVideo = {
            dir: path.join(process.cwd(), 'videos')
        };
    } else {
        console.warn('Playwright ffmpeg is not available in this environment; video capture is skipped. Traces and screenshots will still be generated.');
    }

    this.context = await this.browser.newContext(contextOptions);

    await this.context.tracing.start({
        screenshots: true,
        snapshots: true,
        sources: true
    });

    this.page = await this.context.newPage();
    this.initializePages();
});

After(async function (scenario) {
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
    }

    if (this.context) {
        await this.context.close();
    }

    if (this.browser) {
        await this.browser.close();
    }
});