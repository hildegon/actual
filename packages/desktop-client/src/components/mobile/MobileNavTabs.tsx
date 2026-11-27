import { useEffect, useRef } from 'react';
import type { ComponentType, CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router';

import { useResponsive } from '@actual-app/components/hooks/useResponsive';
import {
  SvgAdd,
  SvgCog,
  SvgChartArea,
  SvgChartBar,
  SvgCreditCard,
  SvgHome,
  SvgPiggyBank,
  SvgReports,
  SvgStoreFront,
  SvgTag,
  SvgTuning,
  SvgWallet,
} from '@actual-app/components/icons/v1';
import { SvgCalendar3 } from '@actual-app/components/icons/v2';
import { theme } from '@actual-app/components/theme';

import { useIsTestEnv } from '#hooks/useIsTestEnv';
import { useSyncServerStatus } from '#hooks/useSyncServerStatus';

export const MOBILE_NAV_HEIGHT = 76;

type NavTabIconProps = {
  width: number;
  height: number;
  style?: CSSProperties;
};

// Personal finance apps served beside Actual (full-page links, not SPA routes).
const APP_LINKS = [
  { name: 'Hogar', href: '/hogar/', Icon: SvgHome },
  { name: 'Evolución', href: '/evolucion/', Icon: SvgChartArea },
  { name: 'Inversiones', href: '/inversiones/', Icon: SvgChartBar },
  { name: 'Deudas', href: '/deudas/', Icon: SvgCreditCard },
];

const ITEM_STYLE: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexDirection: 'column',
  gap: 4,
  padding: '8px 4px',
  minHeight: 60,
  fontSize: 12,
  fontWeight: 500,
  color: theme.mobileNavItem,
  textDecoration: 'none',
  touchAction: 'manipulation',
  textAlign: 'center',
};

export function MobileNavTabs() {
  const { t } = useTranslation();
  const { isNarrowWidth } = useResponsive();
  const status = useSyncServerStatus();
  const isTestEnv = useIsTestEnv();
  const scrollerRef = useRef<HTMLDivElement>(null);

  // Keep the active tab visible when the route changes.
  useEffect(() => {
    const active = scrollerRef.current?.querySelector('[aria-current="page"]');
    active?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  });
  const primary = [
    { name: t('Budget'), path: '/budget', Icon: SvgWallet },
    { name: t('Transaction'), path: '/transactions/new', Icon: SvgAdd },
    { name: t('Accounts'), path: '/accounts', Icon: SvgPiggyBank },
  ];
  const secondary = [
    { name: t('Reports'), path: '/reports', Icon: SvgReports },
    { name: t('Schedules'), path: '/schedules', Icon: SvgCalendar3 },
    { name: t('Payees'), path: '/payees', Icon: SvgStoreFront },
    { name: t('Rules'), path: '/rules', Icon: SvgTuning },
    { name: t('Tags'), path: '/tags', Icon: SvgTag },
    ...(status !== 'no-server' || isTestEnv
      ? [{ name: t('Bank Sync'), path: '/bank-sync', Icon: SvgCreditCard }]
      : []),
    { name: t('Settings'), path: '/settings', Icon: SvgCog },
  ];

  return (
    <nav
      role="navigation"
      className="native-mobile-nav"
      aria-label={t('Navigation')}
      style={{
        display: isNarrowWidth ? 'block' : 'none',
        position: 'fixed',
        bottom: 0,
        width: '100%',
        zIndex: 100,
        color: theme.mobileNavItem,
        backgroundColor: theme.mobileNavBackground,
        borderTop: `1px solid ${theme.menuBorder}`,
        padding:
          '4px max(4px, env(safe-area-inset-right)) max(8px, env(safe-area-inset-bottom)) max(4px, env(safe-area-inset-left))',
      }}
    >
      <div
        className="native-nav-scroller"
        role="group"
        aria-label={t('Sections')}
        ref={scrollerRef}
      >
        {primary.map(tab => (
          <NavTab key={tab.path} {...tab} compact onClick={() => {}} />
        ))}
        {APP_LINKS.map(({ name, href, Icon }) => (
          <a
            key={href}
            href={href}
            className="native-nav-item"
            style={ITEM_STYLE}
          >
            <Icon width={22} height={22} />
            {name}
          </a>
        ))}
        {secondary.map(tab => (
          <NavTab key={tab.path} {...tab} compact onClick={() => {}} />
        ))}
      </div>
    </nav>
  );
}

function NavTab({
  Icon,
  name,
  path,
  compact = false,
  onClick,
}: {
  Icon: ComponentType<NavTabIconProps>;
  name: string;
  path: string;
  compact?: boolean;
  onClick: () => void;
}) {
  return (
    <NavLink
      to={path}
      onClick={onClick}
      style={({ isActive }) => ({
        display: 'flex',
        alignItems: 'center',
        justifyContent: compact ? 'center' : 'flex-start',
        flexDirection: compact ? 'column' : 'row',
        gap: compact ? 4 : 12,
        padding: compact ? '8px 4px' : '12px 16px',
        minHeight: compact ? 60 : 48,
        fontSize: compact ? 12 : 15,
        fontWeight: isActive ? 650 : 500,
        color: isActive ? theme.mobileNavItemSelected : theme.mobileNavItem,
        backgroundColor: isActive
          ? theme.tableRowHeaderBackground
          : 'transparent',
        textDecoration: 'none',
        touchAction: 'manipulation',
        textAlign: 'center',
      })}
    >
      <Icon width={22} height={22} />
      {name}
    </NavLink>
  );
}
