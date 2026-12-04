import { Link } from 'react-router-dom';
import { Globe, Mail, MapPin, Phone } from 'lucide-react';
import { CabexLogo } from './CabexLogo';
import { ACCREDITATIONS, CABEX_COMPANY, ISO_STANDARDS } from '../data/cabexData';

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-[var(--cabex-navy-900)] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Identité */}
          <div className="lg:col-span-4">
            <CabexLogo variant="inverse" />
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {CABEX_COMPANY.legalName} — Partenaire officiel et représentant en
              Algérie de l’organisme de certification international{' '}
              <strong className="font-semibold text-white">
                {CABEX_COMPANY.partnerName}
              </strong>
              .
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {ACCREDITATIONS.map((acc) => (
                <span
                  key={acc.name}
                  className="inline-flex items-center rounded-md border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-xs font-medium text-slate-200"
                >
                  {acc.name}
                </span>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/a-propos" className="transition-colors hover:text-white">
                  À propos &amp; Impartialité
                </Link>
              </li>
              <li>
                <Link to="/certifications" className="transition-colors hover:text-white">
                  Certifications &amp; Services
                </Link>
              </li>
              <li>
                <Link
                  to="/demande-certification"
                  className="transition-colors hover:text-white"
                >
                  Demande de certification
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Référentiels */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">
              Normes ISO couvertes
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {ISO_STANDARDS.map((iso) => (
                <li key={iso.code}>
                  <Link
                    to={`/demande-certification?norme=${encodeURIComponent(iso.code)}`}
                    className="inline-flex items-baseline gap-2 transition-colors hover:text-white"
                  >
                    <span className="font-semibold text-sky-300">{iso.code}</span>
                    <span className="text-xs text-slate-400">{iso.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Coordonnées officielles */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">
              Siège Social &amp; Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <span>{CABEX_COMPANY.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <div className="flex flex-col space-y-1">
                  {CABEX_COMPANY.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                      className="transition-colors hover:text-white"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <div className="flex flex-col space-y-1">
                  {CABEX_COMPANY.emails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="transition-colors hover:text-white"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <span>{CABEX_COMPANY.website}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bas de page */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {CABEX_COMPANY.legalName} — Réf. En-tête{' '}
            {CABEX_COMPANY.docRefs.header} · Fiche {CABEX_COMPANY.docRefs.fiche}.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/mentions-legales" className="transition-colors hover:text-white">
              Mentions légales &amp; Impartialité
            </Link>
            <Link to="/demande-certification" className="transition-colors hover:text-white">
              Fiche de renseignements en ligne
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
