import { useTranslation } from 'react-i18next';

/** Shown while the first page chunk loads; full height so nothing jumps. */
export function RouteFallback() {
  const { t } = useTranslation();
  return (
    <div role="status" className="grid min-h-dvh place-items-center">
      <span className="eyebrow animate-pulse text-stone">{t('common.loading')}</span>
    </div>
  );
}

/** Usually a page chunk that is gone after a new deployment: reloading fixes it. */
export function RouteError() {
  return (
    <div role="alert" className="grid min-h-dvh place-items-center text-center">
      <button type="button" onClick={() => window.location.reload()} className="border border-charcoal px-6 py-3">
        Recharger · إعادة التحميل · Reload
      </button>
    </div>
  );
}
