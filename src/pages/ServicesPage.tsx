import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardList,
  Layers,
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import {
  AUDIT_SERVICES,
  COVERED_SECTORS,
  ISO_STANDARDS,
} from '../data/cabexData';

export function ServicesPage() {
  return (
    <>
      {/* En-tête */}
      <section className="border-b border-[var(--color-border)] bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Catalogue officiel"
            title="Nos Certifications ISO & Services d’Audit"
            description="Des certifications officielles et valides mondialement délivrées en partenariat avec B-ADVANCY CERTIFICATION LTD UK, couvrant les systèmes de management clés et les audits multi-cycles."
          />
        </div>
      </section>

      {/* Tableau / Cartes détaillées des 7 normes ISO */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
            <Layers className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="text-2xl font-extrabold text-[var(--color-ink)]">
            Référentiels ISO couverts
          </h2>
        </div>

        <div className="mt-8 space-y-4">
          {ISO_STANDARDS.map((iso) => (
            <article
              key={iso.code}
              className="rounded-xl border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-xs)] transition-colors hover:border-[var(--color-border-strong)]"
            >
              <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex rounded-md bg-[var(--color-primary)] px-3 py-1 text-xs font-extrabold text-white">
                      {iso.code}
                    </span>
                    <span className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-2.5 py-1 text-xs font-semibold text-[var(--color-ink-muted)]">
                      {iso.category}
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-bold text-[var(--color-ink)]">
                    {iso.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--color-ink-muted)]">
                    {iso.summary}
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-ink-muted)]">
                    Enjeux &amp; bénéfices clés
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {iso.benefits.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2 text-sm text-[var(--color-ink-secondary)]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex lg:col-span-3 lg:justify-end">
                  <Link
                    to={`/demande-certification?norme=${encodeURIComponent(iso.code)}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-4 py-3 text-xs font-bold text-white transition-colors hover:bg-[var(--btn-primary-hover)] lg:w-auto"
                  >
                    <span>Demander un devis</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Services de certification & d'audit */}
      <section className="border-y border-[var(--color-border)] bg-[var(--color-surface-muted)] py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-primary)] text-white">
              <ClipboardList className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-[var(--color-ink)]">
                Nos services de certification et d’audit
              </h2>
              <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
                Un dispositif complet pour chaque étape de maturité de votre
                système de management.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {AUDIT_SERVICES.map((srv) => (
              <div
                key={srv.id}
                className="rounded-xl border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-xs)]"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
                  {srv.subtitle}
                </p>
                <h3 className="mt-2 text-lg font-bold text-[var(--color-ink)]">
                  {srv.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  {srv.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Secteurs d'activité */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <div className="rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-xs)] lg:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
                <Building2 className="h-4 w-4" aria-hidden="true" />
                <span>Couverture multisectorielle</span>
              </div>
              <h2 className="mt-2 text-2xl font-extrabold text-[var(--color-ink)]">
                Secteurs d’activité accompagnés
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                Nos équipes d’auditeurs interviennent dans les principales
                filières industrielles, énergétiques et de services en Algérie.
              </p>
            </div>
            <Link
              to="/demande-certification"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[var(--btn-primary-hover)]"
            >
              <span>Compléter la fiche de renseignements</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {COVERED_SECTORS.map((sector) => (
              <div
                key={sector}
                className="flex items-center gap-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-4 py-3 text-sm font-semibold text-[var(--color-ink-secondary)]"
              >
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-[var(--color-primary)]"
                  aria-hidden="true"
                />
                <span>{sector}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
