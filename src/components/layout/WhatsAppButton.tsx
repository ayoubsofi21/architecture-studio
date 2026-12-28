import { MessageCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { site } from '../../data/site.ts';

export const whatsappUrl = (message: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export function WhatsAppButton() {
  const { t } = useTranslation();
  return (
    <aside aria-label="WhatsApp">
      <a
        href={whatsappUrl(t('common.whatsappMessage'))}
        target="_blank"
        rel="noreferrer"
        aria-label={`${t('common.whatsapp')} ${t('common.newTab')}`}
        className="fixed end-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 grid size-14 place-items-center rounded-full border border-sand bg-clay text-ivory shadow-lg transition-colors hover:bg-charcoal"
      >
        <MessageCircle aria-hidden className="size-6" />
      </a>
    </aside>
  );
}
