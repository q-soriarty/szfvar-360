import { Outlet } from 'react-router-dom';
import { I18nProvider } from '@/lib/i18n-context';

export function Layout() {
  return (
    <I18nProvider>
      <div className="min-h-screen bg-bg text-text">
        <Outlet />
      </div>
    </I18nProvider>
  );
}
