// 只替换宿主已授予的友链徽章，保留其他徽章及其顺序。
export function commentFriend<T extends { kind: string }>(badges: readonly T[], style: unknown) {
  const marker = (style === 'corner' || style === 'icon' || style === 'ring')
    && badges.some(badge => badge.kind === 'friend') ? style : undefined;
  return {
    marker,
    badges: marker ? badges.filter(badge => badge.kind !== 'friend') : badges,
  };
}
