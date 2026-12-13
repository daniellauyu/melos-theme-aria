import type { ThemePresentation } from '@melos/theme';
import { oppositeSide, pageSidebarColumns, sidebarColumns, sidebarLayout } from './sidebar.ts';

function safeCssUrl(raw: string): string | null {
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    return parsed.href.replace(/[\\"'()<>]/gu, (ch) => `%${ch.charCodeAt(0).toString(16).toUpperCase()}`);
  } catch {
    return null;
  }
}

export function homeSidebar(aside: { enable: boolean; homeColumns: string }) {
  return aside.enable && aside.homeColumns !== '1';
}

export const presentation: ThemePresentation = {
  initScript: '/aria-theme-init.js',
  views(site) {
    const { aria, aside, footer, moments } = site;
    const columns = sidebarColumns(aside);
    const showPopular = columns[aside.position].includes('popular')
      || (aside.homeColumns === '3' && columns[oppositeSide(aside.position)].includes('popular'));
    return {
      titles: {
        archives: aria.archiveTitle, categories: aria.categoriesTitle, tags: aria.tagsTitle,
        photos: aria.photosTitle, links: aria.linksTitle, guestbook: aria.guestbookTitle, moments: moments.title,
      },
      archivePeriod: aria.archivePeriod,
      photosGap: aria.photosGap,
      timeline: { effect: moments.effect, maxHeight: moments.maxHeight, emptyText: moments.emptyText },
      cards: true,
      postsAdvertisement: aside.ads?.posts?.enabled !== false ? aside.ads?.posts : undefined,
      sectionBars: true,
      pageBanners: aria.sectionBanners,
      search: aria.search,
      feed: { thumbnails: site.home.showThumbnails, grid: site.appearance.maxWidth === '100%' },
      article: { pin: true, footer: true, pager: site.post.showPager, relatedCovers: true },
      home: {
        carousel: aria.carousel ? { source: aria.carouselSource, items: aria.carouselItems, count: aria.carouselCount } : undefined,
        popularPostsCount: homeSidebar(aside) && showPopular ? aside.latestPostsCount : 0,
        hideHeatmap: homeSidebar(aside),
        hideMoments: homeSidebar(aside),
        momentTags: true,
        friendsInFooter: footer.directory.enabled && footer.directory.showHomeFriends,
        scrollFriends: footer.directory.autoScrollFriends,
        legacyCategories: aria.featuredCategories,
      },
    };
  },
  sidebar: (site, _path, page) => site.aside.enable
    && (page !== 'home' || homeSidebar(site.aside))
    && page !== 'search'
    && (page !== 'article' || site.aria.articleAside)
    && (page !== 'moments' && page !== 'moment' || site.aria.momentsAside),
  sidebarOverride(site, page) {
    const columns = pageSidebarColumns(site.aside, page);
    if (columns) return site.aside.enable && Boolean(columns.left.length || columns.right.length);
  },
  sidebarData(site, page) {
    const { custom, primaryCards, secondaryCards } = sidebarLayout(site.aside, page);
    if (!custom) return;
    const cards = new Set([...primaryCards, ...secondaryCards]);
    return {
      recentComments: cards.has('comments'),
      popularPosts: cards.has('popular') ? site.aside.latestPostsCount : 0,
      activity: cards.has('updates'),
      traffic: cards.has('visits'),
      siteStats: cards.has('stats'),
    };
  },
  styles(site, showAside, page = 'home') {
    const bgPattern = site.appearance.bgPattern ?? (site.appearance.showGridBg ? 'grid' : 'none');
    const bodyClasses = [
      bgPattern === 'none' ? 'aria-no-grid' : `aria-bg-${bgPattern}`,
      !showAside ? 'aria-single-col' : '',
      showAside && sidebarLayout(site.aside, page).primary === 'left' ? 'aria-aside-left' : '',
      site.codeBlock.macDots ? 'aria-cb-dots' : '',
      site.codeBlock.wordWrap ? 'aria-cb-wrap' : '',
    ]
      .filter(Boolean)
      .join(' ');

    const cssParts: string[] = [];
    {
      cssParts.push(
        `:root{--aria-theme:${site.appearance.accentLight};--aria-max-width:${site.appearance.maxWidth};--aria-feed-columns:${site.appearance.fullWidthPostColumns};--melos-feed-columns:${site.appearance.fullWidthPostColumns};}html[data-mode='dark']{--aria-theme:${site.appearance.accentDark};}`,
      );
      const { bgColorLight, bgColorDark } = site.appearance;
      if (bgColorLight) cssParts.push(`html:not([data-mode='dark']) body.theme-aria{--aria-bg:${bgColorLight};}`);
      if (bgColorDark) cssParts.push(`html[data-mode='dark'] body.theme-aria{--aria-bg:${bgColorDark};}`);
      const bgLight = site.appearance.bgImageLight ? safeCssUrl(site.appearance.bgImageLight) : null;
      if (bgLight) {
        cssParts.push(
          `html:not([data-mode='dark']) body.theme-aria{background-image:url("${bgLight}");background-size:cover;background-attachment:fixed;background-repeat:no-repeat;}`,
        );
      }
      const bgDark = site.appearance.bgImageDark ? safeCssUrl(site.appearance.bgImageDark) : null;
      if (bgDark) {
        cssParts.push(
          `html[data-mode='dark'] body.theme-aria{background-image:url("${bgDark}");background-size:cover;background-attachment:fixed;background-repeat:no-repeat;}`,
        );
      }
    }
    const fields = site.fields ?? {};
    cssParts.push(`:root{--aria-reading-size:${fields.fontSize}px;--aria-reading-mobile:${fields.mobileFontSize}px;--aria-reading-line:${fields.lineHeight};--aria-reading-gap:${fields.paragraphGap}em;}`);
    return { bodyClasses, css: cssParts.join('\n') };
  },
};
