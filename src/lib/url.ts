/** Every internal URL goes through here, so a project subpath deployment works unchanged. */
export function withBase(pathname: string): string {
  const base = import.meta.env.BASE_URL || '/';
  if (!pathname.startsWith('/')) return pathname;
  if (base === '/') return pathname;
  return base.replace(/\/+$/, '') + pathname;
}

export const NAV = [
  { href: '/start/', label: 'Start here' },
  { href: '/explore/', label: 'Explore' },
  { href: '/architecture/', label: 'Architecture' },
  { href: '/build/', label: 'Build' },
  { href: '/participate/', label: 'Participate' },
];

/** True when the current path belongs to a navigation destination. */
export function isCurrent(current: string | undefined, href: string): boolean {
  if (!current) return false;
  if (href === '/') return current === '/';
  return current === href || current.startsWith(href);
}
