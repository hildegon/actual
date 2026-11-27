import { useResponsive } from '@actual-app/components/hooks/useResponsive';
import { Navigate, useParams } from 'react-router';

import { MOBILE_NAV_HEIGHT } from './mobile/MobileNavTabs';

// Personal-finance apps served beside Actual on the same origin.
export const FINANCE_APPS = {
  hogar: { title: 'Hogar', src: '/hogar/?embed=1' },
  evolucion: { title: 'Evolución', src: '/evolucion/?embed=1' },
  inversiones: { title: 'Inversiones', src: '/inversiones/?embed=1' },
  deudas: { title: 'Deudas', src: '/deudas/?embed=1' },
} as const;

export type FinanceAppKey = keyof typeof FINANCE_APPS;

export function AppFrame() {
  const { app } = useParams();
  const { isNarrowWidth } = useResponsive();
  if (!app || !(app in FINANCE_APPS)) {
    return <Navigate to="/budget" replace />;
  }
  const { title, src } = FINANCE_APPS[app as FinanceAppKey];
  return (
    <iframe
      // Remount per app so scroll position and state never leak between apps.
      key={app}
      title={title}
      src={src}
      allow="clipboard-read; clipboard-write"
      referrerPolicy="same-origin"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: isNarrowWidth ? MOBILE_NAV_HEIGHT : 0,
        width: '100%',
        height: isNarrowWidth ? `calc(100% - ${MOBILE_NAV_HEIGHT}px)` : '100%',
        border: 0,
        background: 'transparent',
      }}
    />
  );
}
