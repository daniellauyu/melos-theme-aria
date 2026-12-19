// 只替换宿主已授予的友链徽章，保留其他徽章及其顺序。
export function commentFriend<T extends { kind: string; friendPlacement?: 'home' | 'page' }>(badges: readonly T[], style: unknown) {
  const friend = badges.find(badge => badge.kind === 'friend');
  const marker = (style === 'corner' || style === 'icon' || style === 'ring')
    && friend ? style : undefined;
  return {
    marker,
    ...(marker === 'corner' && friend?.friendPlacement && { friendPlacement: friend.friendPlacement }),
    badges: marker ? badges.filter(badge => badge.kind !== 'friend') : badges,
  };
}
