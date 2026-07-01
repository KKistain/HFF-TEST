const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const HTML_FILE = path.resolve(__dirname, 'May 2026 Posts.html');
const OUT_DIR = path.resolve(__dirname, 'instagram_ready');

// Post frames with their native sizes
const POSTS = [
  { id: 'p01', name: 'hff-2026-05-11-li-silos',         w: 1080, h: 1080 },
  { id: 'p02', name: 'hff-2026-05-11-ig-silos',         w: 1080, h: 1080 },
  { id: 'p03', name: 'hff-2026-05-12-li-keeping-up',    w: 1080, h: 1080 },
  { id: 'p04', name: 'hff-2026-05-13-li-sole-vs-pty',   w: 1080, h: 1080 },
  { id: 'p05', name: 'hff-2026-05-14-li-3people',       w: 1080, h: 1080 },
  { id: 'p06', name: 'hff-2026-05-14-li-oneteam',       w: 1080, h: 1080 },
  { id: 'p07', name: 'hff-2026-05-14-li-cta',           w: 1080, h: 1080 },
  { id: 'p08', name: 'hff-2026-05-14-ig-reel-thumb',    w: 1080, h: 1920 },
  { id: 'p09', name: 'hff-2026-05-15-li-difference',    w: 1080, h: 1080 },
  { id: 'p10', name: 'hff-2026-05-18-li-never-comes',   w: 1080, h: 1080 },
  { id: 'p11', name: 'hff-2026-05-19-li-leadmagnet',    w: 1080, h: 1080 },
  { id: 'p12', name: 'hff-2026-05-19-ig-leadmagnet',    w: 1080, h: 1080 },
  { id: 'p13', name: 'hff-2026-05-20-li-r430k',         w: 1080, h: 1080 },
  { id: 'p14', name: 'hff-2026-05-21-li-r28k',          w: 1080, h: 1080 },
  { id: 'p15', name: 'hff-2026-05-22-li-work-harder',   w: 1080, h: 1080 },
  { id: 'p16', name: 'hff-2026-05-22-ig-work-harder',   w: 1080, h: 1080 },
  { id: 'p17', name: 'hff-2026-05-25-li-cantwork',      w: 1080, h: 1080 },
  { id: 'p18', name: 'hff-2026-05-25-ig-incomedoes',    w: 1080, h: 1080 },
  { id: 'p19', name: 'hff-2026-05-26-li-mistakes',      w: 1080, h: 1080 },
  { id: 'p20', name: 'hff-2026-05-27-li-4steps',        w: 1080, h: 1080 },
  { id: 'p21', name: 'hff-2026-05-28-li-conversion',    w: 1080, h: 1080 },
  { id: 'p22', name: 'hff-2026-05-28-ig-reel-thumb',    w: 1080, h: 1920 },
  { id: 'p23', name: 'hff-2026-05-29-li-monthend',      w: 1080, h: 1080 },
];

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const browser = await chromium.launch();

  for (const post of POSTS) {
    // Need a viewport large enough to hold the element
    const page = await browser.newPage({
      viewport: { width: post.w, height: post.h },
      deviceScaleFactor: 1,
    });

    await page.goto('file://' + HTML_FILE, { waitUntil: 'networkidle' });

    // Wait for fonts
    await page.waitForFunction(() => document.fonts.ready);
    await page.waitForTimeout(500);

    const el = await page.$(`#${post.id}`);
    if (!el) {
      console.error(`  [MISS] #${post.id}`);
      await page.close();
      continue;
    }

    const outPath = path.join(OUT_DIR, `${post.name}.png`);
    await el.screenshot({
      path: outPath,
      type: 'png',
    });

    const kb = Math.round(fs.statSync(outPath).size / 1024);
    console.log(`  [OK] ${post.name}.png  (${post.w}×${post.h})  ${kb} KB`);
    await page.close();
  }

  await browser.close();
  console.log(`\nDone — ${POSTS.length} files in ${OUT_DIR}`);
}

main().catch(e => { console.error(e); process.exit(1); });
