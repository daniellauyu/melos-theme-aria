import { it } from 'node:test';
import assert from 'node:assert/strict';
import { sidebarCards, sidebarWeights, sidebarColumns, sidebarColumnForm, sidebarLabels } from '../src/sidebar.ts';

it('旧版侧栏保留位置和排序，新配置允许独立排序和空栏', () => {
  const aside = { position: 'left', widgetWeights: { popular: 1, author: 0 }, secondaryCategories: false, secondaryUpdatedPosts: true };
  const legacy = sidebarColumns(aside);
  assert.equal(legacy.left[0], 'popular');
  assert.ok(!legacy.left.includes('author'));
  assert.deepEqual(legacy.right, ['updated']);
  const form = new FormData();
  form.set('aside_column_order', '1');
  for (const side of ['left', 'right']) {
    for (const card of Object.keys(sidebarLabels)) form.set(`aside_${side}_${card}`, '0');
  }
  form.set('aside_right_popular', '10');
  form.set('aside_right_categories', '1');
  const columns = sidebarColumnForm(form);
  assert.deepEqual(columns, { left: [], right: ['categories', 'popular'] });
  assert.deepEqual(sidebarColumns({ ...aside, columns }), columns);
  assert.deepEqual(sidebarColumnForm(new FormData(), columns), columns);
  form.set('aside_left_qrcode', '-1');
  assert.throws(() => sidebarColumnForm(form), /0 到 999/u);
});

it('开关表单按提交顺序保存已开启组件并拒绝重复或未知组件', () => {
  const form = new FormData();
  form.set('aside_column_order', '2');
  form.append('aside_left_cards', 'updated');
  form.append('aside_left_cards', 'categories');
  assert.deepEqual(sidebarColumnForm(form), { left: ['updated', 'categories'], right: [] });
  form.append('aside_left_cards', 'updated');
  assert.throws(() => sidebarColumnForm(form), /无效或重复/u);
  form.delete('aside_left_cards');
  form.append('aside_right_cards', 'unknown');
  assert.throws(() => sidebarColumnForm(form), /无效或重复/u);
});

it('主侧栏默认次序稳定，同权重不改变相对位置', () => {
  assert.deepEqual(sidebarCards().map(card => card.id), [
    'author', 'notice', 'posts', 'moments', 'comments', 'updates', 'visits', 'qrcode', 'stats', 'countdown', 'tags', 'popular',
  ]);
  const form = new FormData();
  for (const [key, value] of Object.entries({ tags: '0', author: '', stats: '5', moments: '5', unknown: '1' })) {
    form.set('weight_' + key, value);
  }
  const weights = sidebarWeights(form);
  assert.deepEqual(weights, { moments: 5, stats: 5, tags: 0 });
  assert.deepEqual(sidebarCards(weights).filter(card => card.weight).slice(0,3).map(card => card.id), ['moments', 'stats', 'author']);
});
