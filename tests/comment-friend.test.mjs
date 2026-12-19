import assert from 'node:assert/strict';
import { it } from 'node:test';
import { commentFriend } from '../src/comment-friend.ts';

const friend = { kind: 'friend', label: '友链' };
const level = { kind: 'level', label: '初遇' };
const custom = { kind: 'custom', label: '常客' };
const badges = Object.freeze([custom, friend, level]);

it('默认样式和未知配置保留原有友链及等级徽章', () => {
  for (const style of ['badge', undefined, 'unknown']) {
    assert.deepEqual(commentFriend(badges, style), { marker: undefined, badges });
  }
});

it('角标、昵称图标与头像描边只替换友链徽章', () => {
  for (const marker of ['corner', 'icon', 'ring']) {
    assert.deepEqual(commentFriend(badges, marker), { marker, badges: [custom, level] });
    assert.deepEqual(commentFriend([friend], marker), { marker, badges: [] });
  }
});

it('没有友链徽章时不会增加标记', () => {
  for (const list of [[], [level], [{ kind: 'owner' }]]) {
    for (const style of ['badge', 'corner', 'icon', 'ring']) {
      assert.deepEqual(commentFriend(list, style), { marker: undefined, badges: list });
    }
  }
});

it('仅头像角标携带首页或内页友链位置，等级徽章不受影响', () => {
  for (const friendPlacement of ['home', 'page']) {
    const all = [{ ...friend, friendPlacement }, level];
    assert.deepEqual(commentFriend(all, 'corner'), { marker: 'corner', friendPlacement, badges: [level] });
    assert.deepEqual(commentFriend(all, 'icon'), { marker: 'icon', badges: [level] });
    assert.deepEqual(commentFriend(all, 'badge').badges, all);
  }
});
