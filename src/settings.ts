import { pageColumnsForm, sidebarColumnForm, sidebarWeights } from './sidebar';
import { formString, SITE_STATS_KEYS, SOCIAL_URL_CHANNELS, type SiteConfig, type SiteStatsKey, type ThemeOptions } from '@melos/settings';

// 返回待校验字段。宿主统一处理会话、CSRF、Schema 校验和原子保存。
function carouselSettings(form: FormData, current: NonNullable<ThemeOptions['aria']>) {
  return {
    carousel: form.has('carousel'),
    carouselSource: formString(form, 'carouselSource'),
    carouselCount: Number(formString(form, 'carouselCount')),
    carouselStyle: formString(form, 'carouselStyle') || current.carouselStyle,
    carouselRatio: formString(form, 'carouselRatio') || current.carouselRatio,
    carouselImageFit: formString(form, 'carouselImageFit') || current.carouselImageFit,
    carouselInterval: form.has('carouselAutoplayEditor') && !form.has('carouselAutoplay')
      ? 0 : Number(formString(form, 'carouselInterval')),
    carouselItems: formString(form, 'carouselItems').split(/\r?\n/u).filter((line) => line.trim()).map((line) => {
      const [title, href, image = ''] = line.split('|').map((piece) => piece.trim());
      return { title, href, image };
    }),
  };
}

function socialSettings(form: FormData) {
  return {
    email: formString(form, 'social_email').trim(),
    ...Object.fromEntries(SOCIAL_URL_CHANNELS.map(({ key }) => [key, formString(form, `social_${key}`).trim()])),
  };
}

export function parseSettings(activeTab: string, form: FormData, current: { aria: NonNullable<ThemeOptions['aria']>; aside: SiteConfig['aside'] }) {
  let candidate: Record<string, unknown> = {};
  if (activeTab === 'appearance') {
    const rawBgPattern = formString(form, 'bgPattern').trim();
    const bgPattern = rawBgPattern || (form.get('showGridBg') === 'on' ? 'grid' : 'none');
    candidate = {
      appearance: {
        colorMode: formString(form, 'colorMode') as SiteConfig['appearance']['colorMode'],
        accentLight: formString(form, 'accentLight').trim(),
        accentDark: formString(form, 'accentDark').trim(),
        maxWidth: formString(form, 'maxWidth').trim() || undefined,
        fullWidthPostColumns: formString(form, 'fullWidthPostColumns') || undefined,
        bgPattern: bgPattern as SiteConfig['appearance']['bgPattern'],
        showGridBg: bgPattern !== 'none',
        ...(form.has('bgColorLight') && { bgColorLight: formString(form, 'bgColorLight').trim() }),
        ...(form.has('bgColorDark') && { bgColorDark: formString(form, 'bgColorDark').trim() }),
        bgImageLight: formString(form, 'bgImageLight').trim(),
        bgImageDark: formString(form, 'bgImageDark').trim(),
        enableBackToTop: form.get('enableBackToTop') === 'on',
        enableProgressBar: form.get('enableProgressBar') === 'on',
        likeEffect: formString(form, 'likeEffect') as SiteConfig['appearance']['likeEffect'],
      },
    };
  } else if (activeTab === 'nav_footer') {
    const rawAlign = formString(form, 'nav_menuAlign');
    const menuAlign = rawAlign === 'center' || rawAlign === 'right' ? rawAlign : 'left';
    const searchStyle = formString(form, 'nav_searchStyle') === 'icon' ? 'icon' : 'pill';
    const directoryLinks = formString(form, 'footer_directoryLinks').split(/\r?\n/u).filter((line) => line.trim()).map((line) => {
      const [group = '', label = '', ...href] = line.split('|');
      return { group, label, href: href.join('|') };
    });
    candidate = {
      ...(form.has('editSocial') && { social: socialSettings(form) }),
      navbar: {
        sticky: form.get('nav_sticky') === 'on',
        glass: form.get('nav_glass') === 'on',
        menuAlign,
        showLogo: form.get('nav_showLogo') === 'on',
        showTitle: form.get('nav_showTitle') === 'on',
        logoHref: formString(form, 'nav_logoHref').trim(),
        logoRadius: formString(form, 'nav_logoRadius').trim() || '5px',
        showMenuIcons: form.get('nav_showMenuIcons') === 'on',
        menuIconHoverAnim: form.get('nav_menuIconHoverAnim') === 'on',
        showSearch: form.get('nav_showSearch') === 'on',
        searchStyle,
        activeTextShadow: form.get('nav_activeTextShadow') === 'on',
        showTravellings: form.has('nav_showTravellings'),
        showForeverBlog: form.has('nav_showForeverBlog'),
      },
      footer: {
        startDate: formString(form, 'footer_startDate').trim(),
        showRuntime: form.get('footer_showRuntime') === 'on',
        showPoweredBy: form.get('footer_showPoweredBy') === 'on',
        showRss: form.get('footer_showRss') === 'on',
        showSitemap: form.get('footer_showSitemap') === 'on',
        showTrafficBadges: form.get('footer_showTrafficBadges') === 'on',
        fullWidth: form.get('footer_fullWidth') === 'on',
        linkHtml: formString(form, 'footer_linkHtml'),
        ...(form.has('footer_badge_settings') && {
          moeIcp: formString(form, 'footer_moeIcp').trim(),
          foreverBlog: {
            enabled: form.has('footer_foreverBlog'),
            href: formString(form, 'footer_foreverBlogHref').trim() || undefined,
            dayImage: formString(form, 'footer_foreverBlogDay').trim() || undefined,
            nightImage: formString(form, 'footer_foreverBlogNight').trim() || undefined,
          },
        }),
        visitOffset: Math.max(0, Math.floor(Number(formString(form, 'footer_visitOffset') || 0))),
        directory: {
          enabled: form.get('footer_directoryEnabled') === 'on',
          showSocial: form.get('footer_directorySocial') === 'on',
          autoScrollFriends: form.get('footer_directoryAutoScrollFriends') === 'on',
          showHomeFriends: form.get('footer_directoryHomeFriends') === 'on',
          homeFriendPreviewCount: Number(formString(form, 'footer_directoryHomeFriendPreviewCount') || 16),
          links: directoryLinks,
        },
      },
    };
  } else if (activeTab === 'home') {
    const fcNames = form.getAll('fc_name').map((v) => (typeof v === 'string' ? v.trim() : ''));
    const fcTitles = form.getAll('fc_title').map((v) => (typeof v === 'string' ? v.trim() : ''));
    const fcBanners = form.getAll('fc_banner').map((v) => (typeof v === 'string' ? v.trim() : ''));
    const fcHrefs = form.getAll('fc_href').map((v) => (typeof v === 'string' ? v.trim() : ''));
    const featuredItems = fcNames
      .map((name, i) => ({
        name,
        title: fcTitles[i] ?? '',
        banner: fcBanners[i] ?? '',
        href: fcHrefs[i] ?? '',
      }))
      .filter((item) => item.name.length > 0)
      .slice(0, 12);
    const rawCols = formString(form, 'featuredColumns');
    const rawBadge = formString(form, 'featuredBadgeStyle');
    const rawCoverFallback = formString(form, 'coverFallbackMode');
    const coverFallbackMode =
      rawCoverFallback === 'editorial-card' || rawCoverFallback === 'default-rotate'
        ? rawCoverFallback
        : 'text-only';
    const defaultThumbPool = formString(form, 'defaultThumbPool')
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean)
      .slice(0, 24);
    candidate = {
      ...(form.has('editCarousel') && { aria: { ...current.aria, ...carouselSettings(form, current.aria) } }),
      notice: formString(form, 'notice').trim(),
      home: {
        showHero: false,
        heroKicker: '',
        showThumbnails: form.get('showThumbnails') === 'on',
        coverFallbackMode,
        defaultThumbPool,
        showHomeHeatmap: form.get('showHomeHeatmap') === 'on',
        showArchiveHeatmap: form.get('showArchiveHeatmap') === 'on',
        showPublicVisitHeatmap: form.get('showPublicVisitHeatmap') === 'on',
        showFeaturedCategories: form.get('showFeaturedCategories') === 'on',
        featuredTitle: formString(form, 'featuredTitle').trim() || '推荐分类',
        featuredMoreText: formString(form, 'featuredMoreText').trim(),
        featuredColumns: rawCols === '3' ? '3' : '4',
        featuredBadgeStyle: rawBadge === 'temp' || rawBadge === 'none' ? rawBadge : 'count',
        featuredItems,
        defaultThumb: formString(form, 'defaultThumb').trim(),
        emptyText: formString(form, 'emptyText').trim() || '这里还没有内容，去后台写第一篇吧。',
      },
    };
  } else if (activeTab === 'aside') {
    const newColumns = form.has('aside_column_order');
    const selectedStatsSet = new Set(
      form
        .getAll('aside_siteStatsItems')
        .map((v) => (typeof v === 'string' ? v.trim() : ''))
        .filter(Boolean),
    );
    const siteStatsItems: SiteStatsKey[] = SITE_STATS_KEYS.filter((k) => selectedStatsSet.has(k));
    candidate = {
      aside: {
        widgetWeights: newColumns ? current.aside.widgetWeights : sidebarWeights(form),
        enable: form.get('aside_enable') === 'on',
        position: formString(form, 'aside_position') === 'left' ? 'left' : 'right',
        homeColumns: formString(form, 'aside_homeColumns') || undefined,
        secondaryCategories: newColumns ? current.aside.secondaryCategories : form.get('aside_secondaryCategories') === 'on',
        secondaryUpdatedPosts: newColumns ? current.aside.secondaryUpdatedPosts : form.get('aside_secondaryUpdatedPosts') === 'on',
        authorStats: form.has('aside_authorStats_editor')
          ? [1, 2, 3].map(index => formString(form, 'aside_authorStats_' + index)).filter(Boolean)
          : current.aside.authorStats,
        ads: form.has('aside_ads_editor') ? Object.fromEntries(['left', 'right', 'posts'].map(slot => {
          const title = formString(form, 'aside_ad_title_' + slot).trim();
          const href = formString(form, 'aside_ad_href_' + slot).trim();
          const image = formString(form, 'aside_ad_image_' + slot).trim();
          const enabled = !form.has('aside_ad_switches') || form.has('aside_ad_enabled_' + slot);
          return [slot, title || href || image ? { title, href, image, enabled } : undefined];
        })) : current.aside.ads,
        columns: sidebarColumnForm(form, current.aside.columns),
        pageColumns: pageColumnsForm(form, current.aside.pageColumns),
        authorName: formString(form, 'authorName').trim(),
        authorAvatar: formString(form, 'authorAvatar').trim(),
        authorBanner: formString(form, 'authorBanner').trim(),
        authorBio: formString(form, 'authorBio').trim(),
        authorAvatarBackground: form.has('authorAvatarBackground')
          ? formString(form, 'authorAvatarBackground').trim()
          : current.aside.authorAvatarBackground,
        avatarShape: formString(form, 'avatarShape') === 'rounded' ? 'rounded' : 'circle',
        showNotice: form.get('aside_showNotice') === 'on',
        showStats: form.get('aside_showStats') === 'on',
        showSiteStatsCard: form.get('aside_showSiteStatsCard') === 'on',
        siteStatsTitle: formString(form, 'aside_siteStatsTitle').trim() || '站点统计',
        siteStatsItems,
        showLatestPosts: form.get('aside_showLatestPosts') === 'on',
        latestPostsCount: Number(formString(form, 'aside_latestPostsCount') || 5),
        showRecentComments: form.get('aside_showRecentComments') === 'on',
        recentCommentsCount: Number(formString(form, 'aside_recentCommentsCount') || 5),
        recentCommentAvatarShape: formString(form, 'aside_recentCommentAvatarShape') === 'circle' ? 'circle' : 'rounded',
        recentCommentFriendStyle: formString(form, 'aside_recentCommentFriendStyle') || current.aside.recentCommentFriendStyle,
        showMoments: form.get('aside_showMoments') === 'on',
        showTags: form.get('aside_showTags') === 'on',
        maxTags: Number(formString(form, 'aside_maxTags') || 20),
        showQrcode: form.get('aside_showQrcode') === 'on',
        qrcodeImage: formString(form, 'qrcodeImage').trim(),
        qrcodeTitle: formString(form, 'qrcodeTitle').trim() || '关注交流',
        qrcodeDesc: formString(form, 'qrcodeDesc').trim(),
        showLifeCountdown: form.get('aside_showLifeCountdown') === 'on',
      },
    };
  } else if (activeTab === 'code_social') {
    candidate = {
      codeBlock: {
        macDots: form.get('cb_macDots') === 'on',
        wordWrap: form.get('cb_wordWrap') === 'on',
        collapseLong: form.get('cb_collapseLong') === 'on',
        maxHeight: Number(formString(form, 'cb_maxHeight') || 420),
      },
      ...(form.has('social_email') && { social: socialSettings(form) }),
    };
  } else if (activeTab === 'moments') {
    candidate = {
      moments: {
        title: formString(form, 'momentsTitle'),
        emptyText: formString(form, 'momentsEmptyText'),
        effect: formString(form, 'momentsEffect'),
        maxHeight: Number(formString(form, 'momentsMaxHeight')),
      },
    };
  } else if (activeTab === 'search') {
    candidate = { aria: { ...current.aria, search: {
      subtitle: formString(form, 'searchSubtitle').trim(),
      placeholder: formString(form, 'searchPlaceholder').trim(),
      colorfulTopics: form.has('searchColorfulTopics'),
      outlinedTopics: form.has('searchOutlinedTopics'),
      searchTitleIcon: formString(form, 'searchTitleIcon').trim(),
      searchRecommendationsIcon: formString(form, 'searchRecommendationsIcon').trim(),
      searchBanner: formString(form, 'searchBanner').trim(),
    } } };
  } else if (activeTab === 'pages') {
    candidate = { aria: {
      ...current.aria,
      ...(form.has('carouselCount') && carouselSettings(form, current.aria)),
      featuredCategories: [...new Set(formString(form, 'featuredCategories').split(/[,，\n]/u).map((term) => term.trim()).filter(Boolean))],
      sectionBanners: Object.fromEntries(Object.entries(current.aria.sectionBanners).map(([page, url]) => {
        const field = 'sectionBanner_' + page;
        return [page, form.has(field) ? formString(form, field).trim() : url];
      })),
      archiveTitle: formString(form, 'archiveTitle'), archivePeriod: formString(form, 'archivePeriod'),
      tagsTitle: formString(form, 'tagsTitle'), categoriesTitle: formString(form, 'categoriesTitle'),
      photosTitle: formString(form, 'photosTitle'), linksTitle: formString(form, 'linksTitle'), guestbookTitle: formString(form, 'guestbookTitle'),
      articleAside: form.has('articleAside'), momentsAside: form.has('momentsAside'), photosGap: Number(formString(form, 'photosGap')),
    } };
  } else {
    throw new Error('未知的主题设置组');
  }
  return candidate;
}
