export default async function run(page, ui) {
  const results = { steps: [], consoleErrors: [] };
  page.on('console', (m) => { if (m.type() === 'error') results.consoleErrors.push(m.text()); });
  page.on('pageerror', (e) => results.consoleErrors.push(String(e)));

  const snap = () => ui.snapshot();
  const log = (name, ok, extra) => results.steps.push({ name, ok: !!ok, extra });

  // Start quiz
  const s0 = await snap();
  log('landing snapshot', true, s0.slice(0, 400));
  const find = s0.match(/@(e\d+) button "(?:Find Your Hero|FIND YOUR HERO)"/);
  log('landing has CTA', find);
  if (!find) return results;
  await ui.click(find[1]);
  await page.waitForTimeout(1600);

  // Answer questions until out of quiz
  for (let i = 0; i < 20; i++) {
    const body = await page.evaluate(() => document.body.innerText);
    if (/ANALYZING YOUR|Your Hero Has Been Found/i.test(body)) { log('loop end: analysis detected at iter ' + i, true); break; }
    const s = await snap();
    log(`quiz step ${i} snapshot`, true, s.slice(0, 500));
    const radios = page.getByRole('radio');
    const count = await radios.count();
    if (count > 0) {
      await radios.first().click();
      await page.waitForTimeout(200);
    }
    const s2 = await snap();
    const next = s2.match(/@(e\d+) button "(?:NEXT|Next|REVEAL HERO|Reveal Hero)"/);
    if (!next) {
      const bodyNow = await page.evaluate(() => document.body.innerText);
      if (/ANALYZING YOUR|Your Hero Has Been Found/i.test(bodyNow)) { log('completed at step ' + i, true); break; }
      log(`quiz step ${i} no next btn`, false, s2.slice(0, 300));
      break;
    }
    await ui.click(next[1]);
    await page.waitForTimeout(500);
  }

  await page.waitForTimeout(3000);
  const body1 = await page.evaluate(() => document.body.innerText);
  log('analysis/reveal reached', true, body1.slice(0, 300));
  await page.waitForTimeout(3000);
  const body2 = await page.evaluate(() => document.body.innerText);
  log('reveal visible', /Your Hero Has Been Found|Inspect 3D/i.test(body2), body2.slice(0, 300));
  await page.screenshot({ path: 'C:/Users/HP/AppData/Local/Temp/marvel-reveal.png' });

  const imgState = await page.evaluate(() => {
    const img = document.querySelector('.reveal-portrait-inner img');
    return img ? { src: img.getAttribute('src'), w: img.naturalWidth, status: img.dataset.status } : null;
  });
  log('reveal artwork loaded', imgState && imgState.w > 0, imgState);

  const s3 = await snap();
  const inspect = s3.match(/@(e\d+) button "(?:Inspect 3D Collectible Card|INSPECT 3D COLLECTIBLE CARD)"/);
  log('inspect CTA present', inspect);
  if (inspect) {
    await ui.click(inspect[1]);
    await page.waitForTimeout(1400);
    const cardImg = await page.evaluate(() => {
      const img = document.querySelector('.card-artwork-box img');
      return img ? { src: img.getAttribute('src'), w: img.naturalWidth, status: img.dataset.status } : null;
    });
    log('card artwork loaded', cardImg && cardImg.w > 0, cardImg);
    const envImg = await page.evaluate(() => {
      const img = document.querySelector('.character-environment-art');
      return img ? { src: img.getAttribute('src'), w: img.naturalWidth } : null;
    });
    log('environment background loaded', envImg && envImg.w > 0, envImg);
    await page.screenshot({ path: 'C:/Users/HP/AppData/Local/Temp/marvel-card.png' });
  }

  return results;
}
