// Smoke test: loads index.html, checks the footer, then plays one AI-vs-AI game
// at fast speed and reports the winner. Fails on any page error.
// Run: node tests/smoke.js   (needs Playwright with Chromium installed)
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1400, height: 850 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto('file://' + path.resolve(__dirname, '..', 'index.html'));

  const footer = (await page.textContent('#siteFooter')).replace(/\s+/g, ' ').trim();
  if (!footer.includes('Build')) errors.push('footer missing build version');

  await page.click('[data-mode="watch"]');
  await page.selectOption('#menu select[data-k="speed"]', 'fast');
  await page.click('#startBtn');
  const deadline = Date.now() + 240000;
  let stage = '';
  while (Date.now() < deadline) {
    stage = await page.evaluate(() => window.__RB_STATE && window.__RB_STATE.stage);
    if (stage === 'over' || errors.length) break;
    await page.waitForTimeout(1000);
  }
  const result = await page.evaluate(() => { const g = window.__RB_STATE.g; return { winner: g.winner, round: g.round }; });
  await browser.close();

  console.log('footer:', footer);
  console.log('final stage:', stage, 'result:', JSON.stringify(result));
  if (stage !== 'over') errors.push('AI vs AI game did not finish within 4 minutes');
  if (errors.length) { console.error('FAIL\n' + errors.join('\n')); process.exit(1); }
  console.log('PASS');
})();
