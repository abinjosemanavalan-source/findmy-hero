export default async function run(page, ui) {
  const results = { steps: [], consoleErrors: [], downloads: [] };
  page.on('console', (m) => { if (m.type() === 'error') results.consoleErrors.push(m.text()); });
  page.on('pageerror', (e) => results.consoleErrors.push(String(e)));
  page.on('download', (d) => results.downloads.push(d.suggestedFilename()));

  const log = (name, ok, extra) => results.steps.push({ name, ok: !!ok, extra });

  // Complete quiz quickly
  await page.evaluate(() => { window.scrollTo(0, 0); });
  await page.getByRole('button', { name: /find your hero/i }).click();
  await page.waitForTimeout(2000);
  for (let i = 0; i < 14; i++) {
    const body = await page.evaluate(() => document.body.innerText);
    if (/YOUR HERO HAS BEEN FOUND/i.test(body)) { log('quiz done after ' + i, true); break; }
    try {
      await page.getByRole('radio').first().click({ timeout: 8000 });
    } catch (e) {
      log('radio click fail iter ' + i, false, String(e).slice(0, 120));
      break;
    }
    await page.waitForTimeout(200);
    try {
      await page.getByRole('button', { name: /next|reveal hero/i }).click({ timeout: 8000 });
    } catch (e) {
      log('next click fail iter ' + i, false, String(e).slice(0, 120) + ' BODY:' + (await page.evaluate(() => document.body.innerText.slice(0, 150))));
      break;
    }
    await page.waitForTimeout(450);
  }
  await page.waitForTimeout(4500);
  const bodyAfterQuiz = await page.evaluate(() => document.body.innerText);
  log('reveal reached', /YOUR HERO HAS BEEN FOUND/i.test(bodyAfterQuiz), bodyAfterQuiz.slice(0, 150));
  try {
    await page.getByRole('button', { name: /inspect 3d collectible card/i }).click({ timeout: 10000 });
  } catch (e) {
    log('inspect click fail', false, String(e).slice(0, 150));
    return results;
  }
  await page.waitForTimeout(1600);

  // 1) flip button
  try {
    await page.getByRole('button', { name: /show card back|flip card/i }).click({ timeout: 8000 });
    log('flip button works', true);
  } catch (e) { log('flip button missing', false, String(e).slice(0, 100)); }
  await page.waitForTimeout(900);
  const backText = await page.evaluate(() => document.body.innerText);
  log('back shows stats', /ATTRIBUTES|Intelligence|COURAGE/i.test(backText));
  await page.screenshot({ path: 'C:/Users/HP/AppData/Local/Temp/marvel-card-back.png' });

  // flip back (accept either label)
  try {
    await page.getByRole('button', { name: /show card front|view front|flip card/i }).click({ timeout: 8000 });
  } catch (e) { log('flip back fail', false, String(e).slice(0, 100)); }
  await page.waitForTimeout(900);

  // 2) mouse drag rotates card
  const box = await page.locator('.card-perspective').boundingBox();
  const cx = box.x + box.width / 2;
  const cy = box.y + box.height / 2;
  await page.mouse.move(cx, cy);
  await page.mouse.down();
  await page.mouse.move(cx + 60, cy - 20, { steps: 5 });
  await page.mouse.up();
  await page.waitForTimeout(400);
  const rotAfterDrag = await page.evaluate(() => document.querySelector('.card-3d-body')?.style.transform || null);
  log('mouse drag applies rotation', /rotate/.test(rotAfterDrag || ''), rotAfterDrag);

  // 3) touch drag (emulated TouchEvents)
  await page.evaluate(() => {
    const el = document.querySelector('.card-perspective');
    const r = el.getBoundingClientRect();
    const cx2 = r.x + r.width / 2, cy2 = r.y + r.height / 2;
    const t = (x, y) => new Touch({ identifier: 1, target: el, clientX: x, clientY: y });
    const mk = (type, x, y) => el.dispatchEvent(new TouchEvent(type, {
      bubbles: true, cancelable: true,
      touches: type === 'touchend' ? [] : [t(x, y)],
      changedTouches: [t(x, y)],
    }));
    mk('touchstart', cx2, cy2);
    mk('touchmove', cx2 + 40, cy2 - 25);
    mk('touchmove', cx2 + 80, cy2 - 40);
    mk('touchend', cx2 + 80, cy2 - 40);
  });
  await page.waitForTimeout(400);
  const rotAfterTouch = await page.evaluate(() => document.querySelector('.card-3d-body')?.style.transform || null);
  log('touch drag applies rotation', /rotate/.test(rotAfterTouch || ''), rotAfterTouch);

  // 4) drag hint
  log('drag hint present', /DRAG TO EXPLORE/i.test(await page.evaluate(() => document.body.innerText)));

  // 5) Download PNG
  let downloadFired = false;
  const dlPromise = page.waitForEvent('download', { timeout: 25000 }).then((d) => { downloadFired = true; return d.suggestedFilename(); }).catch(() => null);
  await page.getByRole('button', { name: /download/i }).click({ timeout: 8000 });
  const filename = await dlPromise;
  log('PNG download fired', downloadFired, filename);

  // 6) Copy result
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  try {
    await page.getByRole('button', { name: /copy/i }).click({ timeout: 8000 });
    await page.waitForTimeout(500);
    const clip = await page.evaluate(() => navigator.clipboard.readText().catch(() => null));
    log('copy result works', !!clip && clip.length > 20, clip && clip.slice(0, 120));
  } catch (e) { log('copy button missing', false, String(e).slice(0, 100)); }

  // 7) Retake resets
  try {
    await page.getByRole('button', { name: /retake/i }).click({ timeout: 8000 });
    await page.waitForTimeout(1000);
    const body = await page.evaluate(() => document.body.innerText);
    log('retake returns to quiz', /QUESTION/i.test(body), body.slice(0, 150));
  } catch (e) { log('retake missing', false, String(e).slice(0, 100)); }

  return results;
}
