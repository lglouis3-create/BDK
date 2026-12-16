#!/usr/bin/env python3
"""Builds preview-nav/ : a copy of the site from a git ref, for trying a change before it goes live.

    python3 tools/build_preview.py <git ref> [note]

It writes preview-nav/ with keys bdk2-navpreview:*. /BDK/preview/ and bdk2-preview:* are reserved for the
kit migration's own preview (exam-drill-kit review/bdk-move-plan.md), so this script never uses them.

The copy
- keeps its own saved progress (bdk2-navpreview:* in place of bdk2:*), so studying in it never touches the live site's progress;
- reads the live site's data/, pages/ and downloads/ (../), which the change must not alter;
- registers no service worker and no web-app manifest, so it is never installed or cached as the site;
- shows a notice that names the ref and says the progress is separate.
Remove the folder (git rm -r preview-nav) once the change is live or declined.
"""
import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'preview-nav'
PREFIX = 'bdk2-navpreview:'


def show(ref, path):
    return subprocess.run(['git', 'show', f'{ref}:{path}'], cwd=ROOT, check=True, capture_output=True).stdout


def rep(text, old, new, count=None):
    n = text.count(old)
    if n == 0 or (count is not None and n != count):
        sys.exit(f'build_preview: expected {count or "some"} of {old!r}, found {n}')
    return text.replace(old, new)


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    ref = sys.argv[1]
    note = sys.argv[2] if len(sys.argv) > 2 else ''
    sha = subprocess.run(['git', 'rev-parse', '--short', ref], cwd=ROOT, check=True, capture_output=True, text=True).stdout.strip()
    (OUT / 'assets').mkdir(parents=True, exist_ok=True)

    app = show(ref, 'assets/app.js').decode()
    app = rep(app, "'bdk2:", "'" + PREFIX)
    app = rep(app, "fetch('data/", "fetch('../data/", 3)
    app = rep(app, '"pages/p${p.page}.webp"', '"../pages/p${p.page}.webp"', 2)
    app = rep(app, 'href="downloads/', 'href="../downloads/')
    app = rep(app, "navigator.serviceWorker.register('sw.js')", "Promise.resolve()", 1)   # no offline copy of the preview
    assert "'bdk2:" not in app, 'a bdk2: key is left in app.js'
    (OUT / 'assets' / 'app.js').write_text(app)
    (OUT / 'assets' / 'style.css').write_bytes(show(ref, 'assets/style.css'))
    (OUT / 'version.json').write_bytes(show(ref, 'version.json'))

    html = show(ref, 'index.html').decode()
    html = rep(html, "'bdk2:theme'", "'" + PREFIX + "theme'", 1)
    html = rep(html, '  <link rel="manifest" href="manifest.webmanifest">\n', '', 1)
    html = rep(html, 'href="assets/icon-192.png"', 'href="../assets/icon-192.png"', 1)
    html = rep(html, '<title>', '<meta name="robots" content="noindex">\n  <title>Preview · ', 1)
    banner = ('<div style="background:#ffe08a;color:#222;padding:8px 16px;font:600 14px/1.4 system-ui,sans-serif;text-align:center">'
              f'Preview ({sha}){" · " + note if note else ""}. Progress here is separate from the live site. '
              '<a href="../" style="color:#222">Open the live site</a></div>')
    html = rep(html, '<body>', '<body>\n' + banner, 1)
    (OUT / 'index.html').write_text(html)
    print(f'preview-nav/ built from {ref} ({sha})')


if __name__ == '__main__':
    main()
