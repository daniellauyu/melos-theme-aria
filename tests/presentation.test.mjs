import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { it } from 'node:test';
import { presentation } from '../src/presentation.ts';

const { settings } = JSON.parse(readFileSync(new URL('../theme.json', import.meta.url), 'utf8'));
const fields = Object.fromEntries(settings.find(tab => tab.id === 'reading').fields.map(f => [f.key, f.default]));
const site = {
  aside: { enable: true, position: 'left' },
  aria: { articleAside: false, momentsAside: true },
  appearance: { accentLight: '#111111', accentDark: '#ffffff', maxWidth: '1200px', fullWidthPostColumns: 2 },
  codeBlock: { macDots: true },
  fields,
};

it('阅读排版默认值和手机独立字号进入样式', () => {
  const { css, bodyClasses } = presentation.styles(site, true);
  for (const value of ['size:15.5px', 'mobile:15.5px', 'line:1.85', 'gap:0.85em']) {
    assert.ok(css.includes('--aria-reading-' + value));
  }
  assert.match(bodyClasses, /aria-aside-left/);
  const override = presentation.styles({ ...site, fields: { ...fields, mobileFontSize: 18 } }, false);
  assert.match(override.css, /size:15.5px;--aria-reading-mobile:18px/);
  assert.match(override.bodyClasses, /aria-single-col/);
  assert.doesNotMatch(override.bodyClasses, /aria-aside-left/);
});

it('搜索、文章和动态分别遵守侧栏开关', () => {
  assert.equal(presentation.sidebar(site, '/browse/search/', 'search'), false);
  assert.equal(presentation.sidebar(site, '/custom/article.html', 'article'), false);
  assert.equal(presentation.sidebar(site, '/posts/example', 'page'), true);
  assert.equal(presentation.sidebar(site, '/journals.html', 'moments'), true);
  assert.equal(presentation.sidebar({ ...site, aside: { enable: false } }, '/', 'home'), false);
});

it('按当前配置生成独立的首页、文章与时间线选项', () => {
  const options = presentation.views({
    ...site, aria: { archiveTitle: '年表', archivePeriod: 'year', carousel: false },
    footer: { directory: { enabled: true, showHomeFriends: true } },
    home: { showThumbnails: false }, post: { showPager: true }, moments: { title: '生活', maxHeight: 300 },
  });
  assert.equal(options.titles.archives, '年表');
  assert.equal(options.timeline.maxHeight, 300);
  assert.equal(options.home.carousel, undefined);
  assert.equal(options.home.friendsInFooter, true);
  assert.equal(options.home.hideHeatmap, true);
  assert.equal(options.article.pager, true);
  assert.equal(options.feed.thumbnails, false);
});

it('背景图仅使用 HTTP(S) 并转义 CSS 定界符', () => {
  const appearance = { ...site.appearance, bgImageLight: 'javascript:alert(1)', bgImageDark: 'https://example.org/a(b).jpg' };
  const { css } = presentation.styles({ ...site, appearance }, false);
  assert.doesNotMatch(css, /javascript:/);
  assert.ok(css.includes('url("https://example.org/a%28b%29.jpg")'));
});

it('首页单栏保留正文区动态与热力图，不影响其他页面；旧配置保持双栏', () => {
  for (const homeColumns of [undefined, '1', '2', '3']) {
    const config = {
      ...site, aside: { ...site.aside, homeColumns }, home: {}, footer: { directory: {} },
      post: {}, moments: {},
    };
    const enabled = homeColumns !== '1';
    assert.equal(presentation.sidebar(config, '/', 'home'), enabled);
    assert.equal(presentation.sidebar(config, '/posts', 'posts'), true);
    const { home } = presentation.views(config);
    assert.equal(home.hideHeatmap, enabled);
    assert.equal(home.hideMoments, enabled);
  }
});

it('多套背景底纹输出对应 body 类名并兼容旧版 showGridBg 布尔开关', () => {
  for (const pattern of ['grid', 'dots', 'diagonal', 'crosshatch', 'blueprint', 'ruled', 'aurora', 'cosmos']) {
    const { bodyClasses } = presentation.styles({
      ...site,
      appearance: { ...site.appearance, bgPattern: pattern, showGridBg: true },
    }, true, 'home');
    assert.ok(bodyClasses.split(/\s+/u).includes(`aria-bg-${pattern}`), pattern);
  }
  const noneResult = presentation.styles({
    ...site,
    appearance: { ...site.appearance, bgPattern: 'none', showGridBg: false },
  }, true, 'home');
  assert.ok(noneResult.bodyClasses.split(/\s+/u).includes('aria-no-grid'));

  const legacyOff = presentation.styles({
    ...site,
    appearance: { ...site.appearance, bgPattern: undefined, showGridBg: false },
  }, true, 'home');
  assert.ok(legacyOff.bodyClasses.split(/\s+/u).includes('aria-no-grid'));
});
