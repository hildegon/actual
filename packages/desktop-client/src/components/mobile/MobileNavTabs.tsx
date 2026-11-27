import { useState } from 'react';
import type { ComponentType, CSSProperties } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { NavLink } from 'react-router';

import { Button } from '@actual-app/components/button';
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

export function MobileNavTabs() {
  const { t } = useTranslation();
  const { isNarrowWidth } = useResponsive();
  const status = useSyncServerStatus();
  const isTestEnv = useIsTestEnv();
  const [isOpen, setOpen] = useState(false);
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
      data-navbar-state={isOpen ? 'open' : 'default'}
      onKeyDown={event => {
        if (event.key === 'Escape') setOpen(false);
      }}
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
        id="native-secondary-navigation"
        hidden={!isOpen}
        style={{ maxHeight: '55dvh', overflowY: 'auto' }}
      >
        {APP_LINKS.map(({ name, href, Icon }) => (
          <a
            key={href}
            href={href}
            className="native-app-link"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '12px 16px',
              minHeight: 48,
              fontSize: 15,
              fontWeight: 500,
              color: theme.mobileNavItem,
              textDecoration: 'none',
              touchAction: 'manipulation',
            }}
          >
            <Icon width={22} height={22} />
            {name}
          </a>
        ))}
        <div
          role="separator"
          style={{ borderTop: `1px solid ${theme.menuBorder}`, margin: '4px 0' }}
        />
        {secondary.map(tab => (
          <NavTab key={tab.path} {...tab} onClick={() => setOpen(false)} />
        ))}
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
        }}
      >
        {primary.map(tab => (
          <NavTab
            key={tab.path}
            {...tab}
            compact
            onClick={() => setOpen(false)}
          />
        ))}
        <Button
          variant="bare"
          aria-expanded={isOpen}
          aria-controls="native-secondary-navigation"
          onPress={() => setOpen(open => !open)}
          style={{ minHeight: 60, flexDirection: 'column', gap: 4 }}
        >
          <SvgTuning width={22} height={22} />
          <Trans>More</Trans>
        </Button>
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
