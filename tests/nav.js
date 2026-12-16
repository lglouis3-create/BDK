// Navigation: four tabs (Today, Practice, Drugs, Progress), one highlighted tab per screen,
// List and Compare behind one switch, and an end screen that returns to the tab the session started from.
const { QUIZ_DAY, check, open, run, overflow } = require('./lib');

const activeTab = p => p.$eval('.topbar nav .active', b => b.dataset.go).catch(() => '');

run('nav', async browser => {
  const { page: p, errors } = await open(browser, { clock: QUIZ_DAY, screen: 'today' });
  const tabs = await p.$$eval('.topbar nav [data-go]', x => x.map(b => b.textContent.trim()));
  check('Four tabs: Today, Practice, Drugs, Progress', tabs.join() === 'Today,Practice,Drugs,Progress', tabs);
  check('The site opens on Today', (await activeTab(p)) === 'today' && !!(await p.$('.banner')) && !(await p.$('[data-start]')));
  check('Today has one "Answer with" chooser', (await p.$$('[data-seg="cramFmt"]')).length === 1);
  check('Today has no Learn/Match start buttons', !(await p.$('[data-bq="learn"]')) && !(await p.$('[data-bq="match"]')));
  check('Today: no sideways scroll', !(await overflow(p)));

  // Practice: the builder only
  await p.click('[data-go-practice]');
  check('"Practice" on Today opens the builder', (await activeTab(p)) === 'setup' && !!(await p.$('[data-start]')) && !(await p.$('.banner')));

  // Drugs: List and Compare share the tab
  await p.click('.topbar nav [data-go="browse"]');
  check('Drugs opens the list', (await activeTab(p)) === 'browse' && (await p.$eval('[data-dsw="browse"]', b => b.getAttribute('aria-pressed'))) === 'true');
  await p.click('[data-dsw="compare"]');
  check('The switch opens Compare in the same tab', (await activeTab(p)) === 'browse' && !!(await p.$('.pagepick')));
  await p.click('[data-back]');
  check('Back returns from Compare to the list', !!(await p.$('[data-dsw="browse"][aria-pressed="true"]')));

  // a session started on Practice ends with "Back to Practice"; one from Today with "Back to Today"
  await p.click('.topbar nav [data-go="setup"]');
  await p.click('[data-seg="mode"] [data-val="learn"]');
  await p.click('[data-start]');
  check('During a session no tab is highlighted', (await activeTab(p)) === '');
  await p.click('[data-quit]');
  const fromPractice = await p.$eval('[data-setup]', b => b.textContent.trim()).catch(() => '');
  check('A session from Practice offers "Back to Practice"', fromPractice === 'Back to Practice', fromPractice);
  await p.click('[data-setup]');
  check('…and it goes there', (await activeTab(p)) === 'setup');

  await p.click('.topbar nav [data-go="today"]');
  await p.click('[data-bq="last"]');
  check('Last look from Today keeps Today highlighted', (await activeTab(p)) === 'today');
  const lastLabel = await p.$eval('[data-setup]', b => b.textContent.trim()).catch(() => '');
  check('Last look from Today offers "Back to Today" (after a Practice session)', lastLabel === 'Back to Today', lastLabel);
  check('The highlighted tab is marked for screen readers', (await p.$eval('.topbar nav [aria-current="page"]', b => b.dataset.go).catch(() => '')) === 'today');

  // Back after a reload, with nothing on the trail, opens Today
  await p.click('.topbar nav [data-go="progress"]');
  await p.click('.topbar nav [data-go="browse"]');
  await p.reload();
  await p.waitForSelector('.topbar nav .active');
  await p.goBack();
  await p.waitForTimeout(300);
  check('Back after a reload opens Today', (await activeTab(p)) === 'today', await activeTab(p));

  // narrow phones (iPhone SE, 12/13 mini): the four tabs fit
  for (const width of [375, 390]) {
    await p.setViewportSize({ width, height: 800 });
    for (const v of ['today', 'setup', 'browse', 'progress']) {
      await p.click(`.topbar nav [data-go="${v}"]`);
      check(`${width}px ${v}: no sideways scroll`, !(await overflow(p)), await p.evaluate(() => document.documentElement.scrollWidth));
    }
  }
  check('No page errors', !errors.length, errors.slice(0, 5));
});
