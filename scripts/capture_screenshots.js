/**
 * Automated Screenshot Capture for News From The Future
 *
 * This script uses Playwright to automatically capture screenshots of all
 * article variants across different markets and probability levels.
 *
 * Usage:
 *   npm install --save-dev playwright
 *   npx playwright install chromium
 *   node capture_screenshots.js
 */

import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { mkdirSync, existsSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Configuration for screenshot capture
const VITE_URL = 'http://localhost:5173'; // Default Vite dev server
const SCREENSHOT_DIR = join(__dirname, 'screenshots');
const WAIT_TIME = 1500; // ms to wait for animations/rendering

// Probability thresholds to capture (low, medium, high)
const PROBABILITY_POINTS = [
  { name: 'low', value: 20 },
  { name: 'medium', value: 50 },
  { name: 'high', value: 80 }
];

async function captureScreenshots() {
  // Create screenshots directory if it doesn't exist
  if (!existsSync(SCREENSHOT_DIR)) {
    mkdirSync(SCREENSHOT_DIR, { recursive: true });
  }

  console.log('🚀 Launching browser...');
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    deviceScaleFactor: 2 // Retina quality for publication
  });
  const page = await context.newPage();

  console.log(`📱 Navigating to ${VITE_URL}...`);
  await page.goto(VITE_URL, { waitUntil: 'networkidle' });

  // Get all market cards
  const marketCards = await page.locator('.market-card').all();
  const totalMarkets = marketCards.length;

  console.log(`📊 Found ${totalMarkets} markets to capture\n`);

  let screenshotCount = 0;

  // Iterate through each market
  for (let marketIndex = 0; marketIndex < totalMarkets; marketIndex++) {
    // Click on the market card to activate it
    await page.locator('.market-card').nth(marketIndex).click();
    await page.waitForTimeout(500); // Wait for market switch

    // Get market title for filename
    const marketTitle = await page.locator('.market-card').nth(marketIndex).locator('h3').textContent();
    const safeMarketName = marketTitle
      .replace(/[^a-zA-Z0-9]/g, '_')
      .replace(/_+/g, '_')
      .toLowerCase()
      .substring(0, 50);

    console.log(`📰 Market ${marketIndex + 1}/${totalMarkets}: ${marketTitle}`);

    // Capture screenshots at different probability levels
    for (const probPoint of PROBABILITY_POINTS) {
      // Set the slider to the target probability
      await page.locator('.prob-slider').fill(probPoint.value.toString());
      await page.waitForTimeout(WAIT_TIME);

      // Generate filename
      const filename = `market_${marketIndex + 1}_${safeMarketName}_prob_${probPoint.name}_${probPoint.value}.png`;
      const filepath = join(SCREENSHOT_DIR, filename);

      // Capture screenshot of the article view section
      await page.locator('.article-view').screenshot({
        path: filepath,
        type: 'png'
      });

      screenshotCount++;
      console.log(`  ✅ Captured: ${filename}`);
    }
    console.log('');
  }

  await browser.close();

  console.log(`\n✨ Screenshot capture complete!`);
  console.log(`📁 Total screenshots: ${screenshotCount}`);
  console.log(`📂 Location: ${SCREENSHOT_DIR}`);
  console.log(`\n💡 Next steps:`);
  console.log(`   1. Review screenshots in the 'screenshots/' directory`);
  console.log(`   2. Use \\includegraphics{screenshots/filename.png} in LaTeX`);
}

// Main execution
(async () => {
  try {
    await captureScreenshots();
  } catch (error) {
    console.error('❌ Error during screenshot capture:', error);
    process.exit(1);
  }
})();
