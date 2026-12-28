import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, NavLink, useLocation } from 'react-router';
import { site } from '../../data/site.ts';
import { useLocale } from '../../hooks/useLocale.ts';
import { LanguageSwitcher } from './LanguageSwitcher.tsx';

const links = [
  { to: '/projects', key: 'nav.projects' },
  { to: '/studio', key: 'nav.studio' },
  { to: '/contact', key: 'nav.contact' },
] as const;

export function Navbar() {
  const { t } = useTranslation();
  const { localize } = useLocale();
  const { pathname, key } = useLocation();
  const menu = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => menu.current?.close(), [key]);
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 48rem)');
    const close = () => desktop.matches && menu.current?.close();
    desktop.addEventListener('change', close);
    return () => desktop.removeEventListener('change', close);
  }, []);

  const overHero = pathname === '/' && !scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
        overHero ? 'border-ivory/25 text-ivory' : 'border-sand bg-ivory/95 text-charcoal backdrop-blur'
      }`}
    >
      <div className="container-page flex h-20 items-center justify-between gap-2">
        <Link to="/" className="min-w-0 font-serif text-xl leading-tight whitespace-nowrap max-[22.4rem]:whitespace-normal sm:text-2xl rtl:max-[25rem]:text-base">
          {localize(site.name)}
        </Link>
        <nav aria-label={t('nav.main')} className="ms-auto hidden md:block">
          <ul className="flex gap-9">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className="border-b border-transparent py-2 text-sm hover:border-current aria-[current=page]:border-terracotta">
                  {t(link.key)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center md:ms-8">
          <LanguageSwitcher />
          <button type="button" onClick={() => menu.current?.showModal()} aria-label={t('nav.open')} aria-haspopup="dialog" className="grid size-11 place-items-center md:hidden">
            <Menu aria-hidden className="size-5" />
          </button>
        </div>
      </div>

      {/* A modal dialog gives focus trapping and Escape handling natively. */}
      <dialog ref={menu} aria-label={t('nav.menu')} className="zellige-lines m-0 h-dvh max-h-none w-full max-w-none bg-ivory text-charcoal">
        <div className="container-page flex h-20 items-center justify-between border-b border-sand">
          <span className="font-serif text-xl">
            {localize(site.name)}
          </span>
          <button type="button" onClick={() => menu.current?.close()} aria-label={t('nav.close')} className="grid size-11 place-items-center">
            <X aria-hidden className="size-5" />
          </button>
        </div>
        <nav aria-label={t('nav.main')} className="container-page">
          <ul>
            {[{ to: '/', key: 'nav.home' } as const, ...links].map((link) => (
              <li key={link.to} className="border-b border-sand">
                <NavLink to={link.to} end onClick={() => menu.current?.close()} className="block py-6 font-serif text-4xl font-light aria-[current=page]:text-clay">
                  {t(link.key)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </header>
  );
}
