// List tab: page-number buttons scroll to the page (in both views), and tapping a term shows every drug that shares it.
const { check, open, run } = require('./lib');

run('terms', async browser => {
  const { page: p, errors } = await open(browser, { viewport: { width: 1000, height: 750 } });
  await p.click('.topbar nav [data-go="browse"]');
  await p.click('[data-listquiz="-1"]');
  for (const view of ['table', 'pdf']) {
    await p.click(`[data-listview] [data-val="${view}"]`);
    await p.click('[data-jump="14"]');
    await p.waitForTimeout(900);
    const r = await p.evaluate(() => ({ here: window.__bdk.here().v, top: Math.round(document.getElementById('pg14').getBoundingClientRect().top) }));
    check(`Page number scrolls to the page (${view})`, r.here === 'browse' && r.top >= 0 && r.top < 200, r);
  }
  // PDF view: categories under the page; Alpha2 agonist
  const chip = await p.$('#pg2 .pageterms [data-lookup="cat"]');
  check('PDF pages: categories listed under the page', !!chip, chip && await chip.textContent());
  await chip.click();
  check('Tapping a category opens its drugs', (await p.evaluate(() => window.__bdk.here().v)) === 'term' && /Alpha2 agonist/.test(await p.textContent('h1')));
  const n = await p.$$eval('.telltable tbody tr', x => x.length);
  const expect = await p.evaluate(() => { const s = new Set(); for (const c of window.__bdk.all()) for (const i of c.d) { const d = c.page.drugs[i]; if ((d.facts.cat || '').toLowerCase() === 'alpha2 agonist') s.add(d.ref); } return s.size; });
  check('Every drug with that category is listed, from every page', n === expect && n >= 2, { n, expect, pages: await p.textContent('.sub') });
  const sim = await p.$$eval('.card [data-lookup="cat"]', x => x.map(e => e.textContent.trim()));
  check('Similar categories offered', sim.some(t => /Alpha/.test(t)), sim);
  await p.click('[data-term-compare]');
  check('Compare side by side opens with those drugs', (await p.$$eval('.cmp thead th', x => x.length - 1)) === Math.min(5, n));
  await p.click('[data-back]');
  check('Back returns to the term', (await p.evaluate(() => window.__bdk.here().v)) === 'term');
  await p.click('[data-back]');
  check('Back again returns to the List', (await p.evaluate(() => window.__bdk.here().v)) === 'browse');
  // table view: category link, and shared indications/side effects from an opened row
  await p.click('[data-listview] [data-val="table"]');
  await p.fill('[data-q]', 'lisinopril');
  await p.click('tr[data-ref] td:nth-child(2)');
  const ind = await p.$('.sharerow [data-lookup="ind"]');
  const indText = await ind.textContent();
  await ind.click();
  const rows = await p.$$eval('.telltable tbody tr', x => x.length);
  check('Tapping an indication lists the drugs that share it', rows > 3 && (await p.textContent('.term-label')).includes('indication'), { indText, rows });
  check('Shared and own items are split', !!(await p.$('.card h2')) && /What all/.test(await p.textContent('#app')));
  await p.click('[data-back]');
  check('Back to the List keeps the search and the open row', (await p.inputValue('[data-q]')) === 'lisinopril' && (await p.$$('tr.detail')).length === 1);
  for (const [q, must, mustNot] of [['beta blocker', 'metoprolol', 'cefdinir'], ['alpha 2', 'brimonidine', null], ['metoprolol lopressor', 'metoprolol tartrate', 'succinate'], ['vitamin d', 'cholecalciferol', 'warfarin']]) {
    await p.fill('[data-q]', q);
    const txt = (await p.textContent('[data-body]')).toLowerCase();
    check(`Search "${q}"`, txt.includes(must) && (!mustNot || !txt.includes(mustNot)), (await p.$$('tr[data-ref]')).length + ' rows');
  }
  await p.fill('[data-q]', 'lisinopril'); await p.click('tr[data-ref] td:nth-child(2)'); await p.click('.sharerow [data-lookup="ind"]');
  await p.setViewportSize({ width: 390, height: 844 });
  check('No sideways scroll on a phone', !(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)));
  check('No page errors', !errors.length, errors.slice(0, 5));
});
