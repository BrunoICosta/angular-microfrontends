import { IconName, Role } from '@mf/shared';

export interface NavItem {
  readonly path: string;
  readonly labelKey: string;
  readonly descriptionKey?: string;
  readonly icon: IconName;
  readonly minimumRole: Role;
  /** Set for areas served by a federated remote. */
  readonly remote?: string;
}

/** Single source for the sidebar, the home cards and the page title. */
export const NAV_ITEMS: readonly NavItem[] = [
  { path: '/home', labelKey: 'shell.nav.home', icon: 'home', minimumRole: 'viewer' },
  {
    path: '/catalog',
    labelKey: 'shell.nav.catalog',
    descriptionKey: 'shell.area.catalog',
    icon: 'grid',
    minimumRole: 'viewer',
    remote: 'catalog',
  },
  {
    path: '/orders',
    labelKey: 'shell.nav.orders',
    descriptionKey: 'shell.area.orders',
    icon: 'receipt',
    minimumRole: 'manager',
    remote: 'orders',
  },
  {
    path: '/analytics',
    labelKey: 'shell.nav.analytics',
    descriptionKey: 'shell.area.analytics',
    icon: 'chart',
    minimumRole: 'manager',
    remote: 'analytics',
  },
];

export function findNavItem(url: string): NavItem | undefined {
  return NAV_ITEMS.find((item) => url === item.path || url.startsWith(`${item.path}/`));
}
