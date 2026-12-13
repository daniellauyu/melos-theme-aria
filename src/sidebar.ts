import type { PageKind } from '@melos/theme';
import type { SiteConfig } from '@melos/settings';

const labels = {
  author: '博主信息', notice: '网站公告', posts: '最新文章', moments: '最近动态',
  comments: '最新评论', updates: '写作活跃度', visits: '访问热度', qrcode: '二维码',
  stats: '站点统计', countdown: '人生倒计时', tags: '标签云',
  popular: '热门文章',
};

export const sidebarSides = ['left', 'right'] as const;
type SidebarSide = typeof sidebarSides[number];
type Columns = Record<SidebarSide, string[]>;
export const sidebarLabels = { ...labels, categories: '分类目录', updated: '最近更新' };
export const oppositeSide = (side: SidebarSide): SidebarSide => side === 'left' ? 'right' : 'left';

export function sidebarCards(weights: Record<string, number> = {}) {
  return Object.entries(labels).map(([id, label], index) => ({
    id, label, weight: weights[id] ?? (index + 1) * 10,
  })).sort((a, b) => a.weight - b.weight);
}

export function sidebarColumns(aside: {
  position: SidebarSide;
  widgetWeights: Record<string, number>;
  secondaryCategories: boolean;
  secondaryUpdatedPosts: boolean;
  columns?: Record<SidebarSide, string[]>;
}) {
  if (aside.columns) return aside.columns;
  const primary = sidebarCards(aside.widgetWeights).filter(card => card.weight > 0).map(card => card.id);
  const secondary = [
    ...(aside.secondaryCategories ? ['categories'] : []),
    ...(aside.secondaryUpdatedPosts ? ['updated'] : []),
  ];
  return aside.position === 'left' ? { left: primary, right: secondary } : { left: secondary, right: primary };
}

export const sidebarPageLabels = {
  posts: '文章列表', article: '文章详情', moments: '动态列表与详情', links: '友链',
  archives: '归档', categories: '分类', tags: '标签', photos: '相册',
  page: '独立页面', search: '搜索', guestbook: '留言板', notFound: '404 页面', other: '其他内页',
} satisfies Record<Exclude<PageKind, 'home' | 'moment'>, string>;

type SidebarPage = keyof typeof sidebarPageLabels;
export const sidebarPages = Object.keys(sidebarPageLabels) as SidebarPage[];

export function sidebarWidgetLabels(page?: SidebarPage): Record<string, string> {
  return page === 'article' || page === 'page' ? { ...sidebarLabels, toc: '文章目录' } : sidebarLabels;
}

export function pageSidebarColumns(aside: SiteConfig['aside'], page: PageKind) {
  return page === 'home' ? undefined : aside.pageColumns?.[page === 'moment' ? 'moments' : page];
}

export function sidebarLayout(aside: SiteConfig['aside'], page: PageKind) {
  const custom = pageSidebarColumns(aside, page);
  const columns = custom ?? sidebarColumns(aside);
  const preferred = aside.position;
  const opposite = oppositeSide(preferred);
  const primary = custom && !columns[preferred].length && columns[opposite].length ? opposite : preferred;
  const secondary = oppositeSide(primary);
  return {
    primary, secondary, custom,
    primaryCards: columns[primary],
    secondaryCards: custom || (page === 'home' && aside.homeColumns === '3') ? columns[secondary] : [],
  };
}

function enabledCards(form: FormData, name: string, labels: Record<string, string>) {
  const ids = form.getAll(name);
  if (!ids.every(id => typeof id === 'string') || ids.some(id => !Object.hasOwn(labels, id)) ||
      new Set(ids).size !== ids.length) {
    throw new Error('侧栏组件无效或重复，请刷新设置页后再试。');
  }
  return ids;
}

export function pageColumnsForm(form: FormData, previous?: Record<string, Columns>) {
  if (!form.has('aside_page_columns')) return previous;
  const pages = { ...previous };
  for (const page of sidebarPages) {
    const mode = form.get(`aside_page_${page}`);
    if (mode === 'default') delete pages[page];
    else if (mode === 'custom') {
      const labels = sidebarWidgetLabels(page);
      pages[page] = {
        left: enabledCards(form, `aside_page_${page}_left_cards`, labels),
        right: enabledCards(form, `aside_page_${page}_right_cards`, labels),
      };
    } else {
      throw new Error('内页侧栏模式无效，请刷新设置页后再试。');
    }
  }
  return Object.keys(pages).length ? pages : undefined;
}

export function sidebarGroups(ids: string[]) {
  // Keep keyboard order when the final group sticks to the viewport.
  const tailStart = ids.findLastIndex(id => !['stats', 'countdown', 'tags'].includes(id)) + 1;
  return [
    { className: 'aria-aside-head', ids: ids.slice(0, tailStart) },
    { className: 'aria-aside-tail', ids: ids.slice(tailStart) },
  ].filter(group => group.ids.length);
}

export function sidebarColumnForm(form: FormData, previous?: Record<SidebarSide, string[]>) {
  if (!form.has('aside_column_order')) return previous;
  if (form.get('aside_column_order') === '2') {
    return {
      left: enabledCards(form, 'aside_left_cards', sidebarLabels),
      right: enabledCards(form, 'aside_right_cards', sidebarLabels),
    };
  }
  const parse = (side: SidebarSide) => {
    const cards = Object.entries(sidebarLabels).map(([id, label]) => {
      const raw = form.get(`aside_${side}_${id}`);
      const rank = typeof raw === 'string' && /^\d{1,3}$/u.test(raw) ? Number(raw) : NaN;
      if (!Number.isInteger(rank)) throw new Error(`${label}的排序须填写 0 到 999 的整数。`);
      return { id, rank };
    });
    return cards.filter(({ rank }) => rank > 0).sort((a, b) => a.rank - b.rank).map(({ id }) => id);
  };
  return { left: parse('left'), right: parse('right') };
}

export function sidebarWeights(form: FormData) {
  return Object.fromEntries(Object.keys(labels).flatMap(id => {
    const value = form.get('weight_' + id);
    return value == null || value === '' ? [] : [[id, Number(value)]];
  }));
}
