#!/usr/bin/env python3
"""Exercise the two-file contract, Paper and the public receipt in Chromium."""
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def luminance(rgb):
    def linear(c):
        c /= 255
        return c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4
    return sum(linear(c) * w for c, w in zip(rgb, (.2126, .7152, .0722)))


def check_ink(colors):
    def check(a, b, minimum=4.5):
        low, high = sorted(map(luminance, [colors[a], colors[b]]))
        ratio = (high + .05) / (low + .05)
        assert ratio >= minimum, (a, colors[a], b, colors[b], ratio)
    for surface in ['stage', 'pane']:
        for ink in ['fg', 'fg-dim', 'muted', 'voice', 'up', 'down', 'warn', 'evidence', 'provider']:
            check(ink, surface)
        check('control', surface, 3)
    for ink in ['up', 'down', 'warn']:
        check(ink, 'seat-' + ink)
        check('fg-dim', 'seat-' + ink)


# Resolve actual computed colours, including color-mix and transparent seats.
SAMPLE = '''host => {
  const ctx = document.createElement('canvas').getContext('2d');
  const style = getComputedStyle(host);
  const rgb = name => {
    ctx.fillStyle = style.getPropertyValue('--r-stage');
    ctx.fillRect(0, 0, 1, 1);
    const value = style.getPropertyValue('--r-' + name).trim();
    if (!CSS.supports('color', value)) throw Error(name + ': ' + value);
    ctx.fillStyle = value;
    ctx.fillRect(0, 0, 1, 1);
    return [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3);
  };
  const roles = 'fg fg-dim muted voice up down warn evidence provider stage pane control seat-up seat-down seat-warn';
  return Object.fromEntries(roles.split(' ').map(name => [name, rgb(name)]));
}'''


def verify(page):
    page.route('https://**/*', lambda route: route.abort())
    page.goto((ROOT / 'index.html').as_uri())
    release = page.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--oo-release').trim()")
    assert page.locator('#readout-release').inner_text() == 'v' + release.strip('"')
    assert page.locator('#readout-tokens').inner_text() == 'Unavailable'
    for speaker in ['broadcast', 'console']:
        other = '' if speaker == 'broadcast' else 'reg-broadcast'
        for medium in ['screen', 'preview', 'print']:
            page.emulate_media(media='print' if medium == 'print' else 'screen')
            preview = 'oo-paper' if medium == 'preview' else ''
            content = '<h1 class="oo-display">Price <em>moves.</em></h1><p class="oo-read">Record</p>'
            page.set_content(f'''<body class="oo-root reg-{speaker} oo-print">
                <article class="{preview}">{content}
                <aside class="oo-register-quote {other}">{content}</aside></article>''')
            for file in ['tokens.css', 'components.css']:
                page.add_style_tag(path=ROOT / file)
            for selector in ['article', 'aside']:
                host = page.locator(selector)
                broadcast = (speaker == 'broadcast') == (selector == 'article')
                colors = host.evaluate(SAMPLE)
                check_ink(colors)
                if medium == 'screen':
                    assert colors['voice'] == ([232, 146, 124] if broadcast else [233, 171, 14])
                else:
                    assert colors['stage'] == [239, 230, 220]
                    assert colors['voice'] == ([145, 67, 48] if broadcast else [127, 84, 5])
                title = host.locator(':scope > h1').evaluate('e => {const s=getComputedStyle(e); return [s.fontFamily,s.fontWeight,s.textTransform]}')
                assert ('Fraunces' if broadcast else 'Pixelify Sans') in title[0]
                assert title[1:] == (['560', 'none'] if broadcast else ['600', 'uppercase'])
                reading = host.locator(':scope > p').evaluate('e => getComputedStyle(e).fontFamily')
                assert ('Fraunces' if broadcast else 'JetBrains Mono') in reading


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path='/usr/bin/chromium')
        verify(browser.new_page())
        browser.close()
    print('PASS [registers] receipt, local CSSOM fallback, typography and contrast in screen, preview and print')
