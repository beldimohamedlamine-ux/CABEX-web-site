import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { CabexLogo } from './CabexLogo';
import { CABEX_COMPANY } from '../data/cabexData';

const NAV_LINKS = [
  { to: '/', label: 'Accueil' },
  { to: '/a-propos', label: 'À propos & Impartialité' },
  { to: '/certifications', label: 'Certifications & Services' },
  { to: '/contact', label: 'Contact' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-white/95 backdrop-blur-md">
      {/* Barre institutionnelle supérieure */}
      <div className="hidden border-b border-[var(--color-border)] bg-[var(--cabex-navy-900)] text-slate-200 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-xs sm:px-6 lg:px-8">
          <p className="font-medium">
            Représentant officiel en Algérie de{' '}
            <span className="font-semibold text-white">
              {CABEX_COMPANY.partnerName}
            </span>
          </p>
          <div className="flex items-center gap-5">
            <a
              href="tel:+213540761530"
              className="inline-flex items-center gap-1.5 text-slate-200 transition-colors hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
              <span>{CABEX_COMPANY.phones[0]}</span>
            </a>
            <a
              href={`mailto:${CABEX_COMPANY.primaryEmail}`}
              className="text-slate-200 transition-colors hover:text-white"
            >
              {CABEX_COMPANY.primaryEmail}
            </a>
          </div>
        </div>
      </div>

      {/* Navigation principale */}
      <div className="mx-auto flex h-[var(--header-height)] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="rounded-md py-1 focus-visible:outline-none"
        >
          <CabexLogo />
          <span className="sr-only"> — Retour à l’accueil</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigation principale">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-md px-3.5 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[var(--color-primary-soft)] text-[var(--color-primary)]'
                    : 'text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-ink)]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/demande-certification"
            className="hidden items-center gap-1.5 rounded-lg bg-[var(--btn-primary-bg)] px-4 py-2.5 text-sm font-semibold text-[var(--btn-primary-text)] shadow-[var(--shadow-xs)] transition-colors hover:bg-[var(--btn-primary-hover)] sm:inline-flex"
          >
            <span>Demander une certification</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-[var(--color-border)] bg-white text-[var(--color-ink)] transition-colors hover:bg-[var(--color-surface-muted)] lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[var(--color-border)] bg-white px-4 py-4 shadow-md lg:hidden"
        >
          <nav className="flex flex-col space-y-1" aria-label="Navigation mobile">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-3 text-sm font-semibold ${
                    isActive
                      ? 'bg-[var(--color-primary-soft)] text-[var(--color-primary)]'
                      : 'text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-muted)]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/demande-certification"
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-4 py-3 text-sm font-semibold text-white"
            >
              <span>Demander une certification</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
