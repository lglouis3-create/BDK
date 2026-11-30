// Today's plan: the "Answer with" setting applies to it (and to Learn), and its parts can be turned on and off.
const { QUIZ_DAY, check, open, run, answerRight } = require('./lib');

const kindOf = async p => (await p.$('[data-opt]')) ? 'mc' : (await p.$('[data-copt]')) ? 'multi' : (await p.$('[data-input]')) ? 'written' : 'self';
const planText = p => p.textContent('.plan-text');

// answers up to n questions of a Learn session and returns the kinds of question seen
async function walk(p, n) {
  const seen = {};
  for (let i = 0; i < n; i++) {
    if (await p.$('[data-cont]')) { await p.click('[data-cont]'); continue; }
    if (!(await p.$('.prompt'))) break;
    const k = await kindOf(p);
    seen[k] = (seen[k] || 0) + 1;
    await answerRight(p);
    await p.click('[data-next]');
  }
  return seen;
}

run('plan', async browser => {
  const { page: p, errors } = await open(browser, { clock: QUIZ_DAY });
  await p.click('[data-labday="thu"]');
  await p.waitForSelector('[data-plan]');
  check('Answer chooser sits with Today\'s plan', !!(await p.$('.banner [data-seg="cramFmt"]')));

  // ---- Multiple choice: Today's plan never asks for typing or a self-check
  await p.click('.banner [data-seg="cramFmt"] [data-val="choice"]');
  await p.click('[data-plan]');
  let seen = await walk(p, 60);
  check('Multiple choice: plan asks only multiple choice and checkboxes', !seen.written && !seen.self && (seen.mc || 0) > 0, seen);

  // ---- Written: typed answers appear in the plan's recall steps
  await p.click('.topbar nav [data-go="setup"]');
  await p.click('.banner [data-seg="cramFmt"] [data-val="written"]');
  await p.click('[data-plan]');
  seen = await walk(p, 60);
  check('Written: plan asks typed answers', (seen.written || 0) > 0, seen);

  // ---- Select ALL: only list answers
  await p.click('.topbar nav [data-go="setup"]');
  await p.click('.banner [data-seg="cramFmt"] [data-val="selectall"]');
  await p.click('[data-plan]');
  seen = await walk(p, 30);
  check('Select ALL: plan asks only checkbox questions', Object.keys(seen).every(k => k === 'multi') && seen.multi > 0, seen);

  // ---- parts of the plan
  await p.click('.topbar nav [data-go="setup"]');
  await p.click('.banner [data-seg="cramFmt"] [data-val="mixed"]');
  const before = await planText(p);
  const parts = await p.$$eval('[data-planpart]', x => x.map(e => e.dataset.planpart));
  check('Plan offers reviews due and each quiz page', parts[0] === 'due' && parts.length === 4, parts);
  await p.click('[data-planpart="16"]');
  const after = await planText(p);
  const n = t => +((t.match(/(\d+)\s+new card/) || [0, 0])[1]);
  check('Turning a page off removes its new cards', n(after) < n(before), { before, after });
  for (const k of parts) if (k !== '16') await p.click(`[data-planpart="${k}"]`);
  check('Everything off: nothing to start', (await p.textContent('[data-plan]')).includes('Nothing selected'), await planText(p));
  for (const k of parts) await p.click(`[data-planpart="${k}"]`);
  check('Turned back on: same plan as before', (await planText(p)) === before, await planText(p));

  // ---- sessions of 50, from the banner and from Progress; every session opens at its top
  check('Plan button names the next 50', /Start next 50/.test(await p.textContent('[data-plan]')), await p.textContent('[data-plan]'));
  await p.evaluate(() => window.scrollTo(0, 600));
  await p.click('[data-plan]');
  check('Plan session holds 50 cards and opens at the top', (await p.evaluate(() => window.__bdk.session().cards.length)) === 50 && (await p.evaluate(() => scrollY)) === 0);
  await p.click('[data-quit]');
  check('End screen offers the next plan cards', !!(await p.$('[data-moreplan]')));
  await p.click('.topbar nav [data-go="progress"]');
  await p.click('[data-tip-act="0"]');
  check('Progress starts the same 50-card session', (await p.evaluate(() => window.__bdk.session().cards.length)) === 50);
  await p.click('[data-quit]');
  await p.click('.topbar nav [data-go="setup"]');
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await p.click('[data-seg="mode"] [data-val="written"]');
  await p.click('[data-start]');
  check('A session from the Start bar opens at the top', (await p.evaluate(() => scrollY)) === 0);
  await p.click('.topbar nav [data-go="setup"]');

  // ---- Study step 3 shows the chooser for Learn
  await p.click('[data-seg="mode"] [data-val="learn"]');
  check('Study: Learn mode shows "Answer with"', await p.isVisible('[data-fmtrow]'));
  await p.click('[data-seg="mode"] [data-val="mc"]');
  check('Study: Test mode hides it', !(await p.isVisible('[data-fmtrow]')));
  check('No page errors', !errors.length, errors.slice(0, 5));
});
