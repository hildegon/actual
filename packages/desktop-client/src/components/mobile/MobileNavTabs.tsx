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

export const MOBILE_NAV_HEIGHT = 96;

type NavTabIconProps = {
  width: number;
  height: number;
  style?: CSSProperties;
};

// Personal finance apps embedded in the shell (see AppFrame) so this bar stays visible.
const APP_LINKS = [
  { name: 'Hogar', path: '/apps/hogar', Icon: SvgHome },
  { name: 'Evolución', path: '/apps/evolucion', Icon: SvgChartArea },
  { name: 'Inversiones', path: '/apps/inversiones', Icon: SvgChartBar },
  { name: 'Deudas', path: '/apps/deudas', Icon: SvgCreditCard },
];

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
        bottom: 'max(10px, env(safe-area-inset-bottom))',
        left: 12,
        right: 12,
        zIndex: 100,
        color: theme.mobileNavItem,
        // Frosted-glass floating bar
        backgroundColor: `color-mix(in srgb, ${theme.mobileNavBackground} 78%, transparent)`,
        WebkitBackdropFilter: 'saturate(180%) blur(22px)',
        backdropFilter: 'saturate(180%) blur(22px)',
        borderRadius: 26,
        boxShadow:
          '0 0 0 0.5px rgba(60, 50, 40, 0.14), 0 8px 24px rgba(60, 50, 40, 0.16)',
        padding: 4,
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
        {APP_LINKS.map(tab => (
          <NavTab key={tab.path} {...tab} compact onClick={() => {}} />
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
