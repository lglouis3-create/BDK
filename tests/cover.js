// "Every question" for a quiz: a seen counter, a per-page list, and a pass through every unseen question
// page by page and topic by topic, essential knowledge included.
const { check, open, run, answerRight } = require('./lib');

const FINAL_EVE = new Date('2027-04-04T18:00:00-05:00');   // the day before the cumulative final (QUIZZES)

run('cover', async browser => {
  const { page: p, errors } = await open(browser, { clock: FINAL_EVE, screen: 'today' });
  const want = await p.evaluate(() => window.__bdk.all().filter(c => ['names', 'class', 'rx', 'ind', 'kse', 'bw', 'notes'].includes(c.topic)));
  const kinds = await p.evaluate(() => [...new Set(window.__bdk.all().filter(c => ['kse', 'bw', 'notes'].includes(c.topic)).map(c => c.k))]);
  const text = await p.textContent('.cover-text');
  check('Banner counts every question for the final', new RegExp(`Seen 0 of ${want.length} `).test(text), text);
  check('The set includes key side effects, boxed warnings and other notes', ['ek-kse', 'ek-bw', 'ek-notes'].every(k => kinds.includes(k)), kinds);
  check('Banner\'s "not studied" count uses the same set', (await p.textContent('.banner')).includes(`not studied, of ${want.length} cards`));
  await p.click('.coverpages summary');
  const rows = await p.$$eval('.coverpages li', x => x.length);
  check('By page: one row per page (26)', rows === 26, rows);

  // go through: page 2 first, topics in order
  await p.click('[data-cover="all"]');
  const seq = [];
  for (let i = 0; i < 40; i++) {
    const info = await p.evaluate(() => {
      const pg = +document.querySelector('.pchip').textContent.match(/^p(\d+)/)[1];
      const q = document.querySelector('.prompt').textContent.trim();
      const c = window.__bdk.card(pg + '|' + q) || window.__bdk.all().find(x => x.page.page === pg && x.q === q);
      return { pg, topic: c.topic };
    });
    seq.push(info);
    await answerRight(p);
    await p.keyboard.press('Enter');
  }
  const order = ['names', 'class', 'rx', 'ind', 'kse', 'bw', 'notes'];
  const sorted = seq.every((x, i) => i === 0 || x.pg > seq[i - 1].pg || (x.pg === seq[i - 1].pg && order.indexOf(x.topic) >= order.indexOf(seq[i - 1].topic)));
  check('Pass starts on page 2 and goes topic by topic', seq[0].pg === 2 && seq[0].topic === 'names' && sorted, seq.slice(0, 3));
  check('Every question asked as multiple choice or checkboxes by default', !(await p.$('[data-input]')) && !(await p.$('[data-reveal]')));
  await p.click('[data-quit]');
  await p.click('.topbar nav [data-go="today"]');
  const after = await p.textContent('.cover-text');
  check('Seen counter rises by the questions answered', new RegExp(`Seen 40 of ${want.length} `).test(after), after);
  await p.click('.coverpages summary');
  const p2 = await p.textContent('.coverpages li:first-child');
  check('Page row shows its own progress', /40 of \d+/.test(p2), p2.replace(/\s+/g, ' '));

  // a single page: only that page, unseen questions first
  await p.click('[data-cover="27"]');
  const pg = +(await p.textContent('.pchip')).match(/^p(\d+)/)[1];
  check('A page button goes through that page only', pg === 27, pg);
  check('No page errors', !errors.length, errors.slice(0, 5));
});
