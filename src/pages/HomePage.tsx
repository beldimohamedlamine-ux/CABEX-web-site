import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Globe2,
  ShieldCheck,
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { CertificationCycleHairline } from '../components/CertificationCycleHairline';
import {
  ACCREDITATIONS,
  ADDED_VALUES,
  CABEX_COMPANY,
  COVERED_SECTORS,
  ISO_STANDARDS,
  IsoStandard,
} from '../data/cabexData';

const CATEGORIES: Array<'Toutes' | IsoStandard['category']> = [
  'Toutes',
  'Qualité',
  'HSE & Énergie',
  'Alimentaire & Médical',
  'Sécurité IT',
];

export function HomePage() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>('Toutes');

  const filteredStandards =
    selectedCategory === 'Toutes'
      ? ISO_STANDARDS
      : ISO_STANDARDS.filter((s) => s.category === selectedCategory);

  return (
    <>
      {/* 1. Hero Institutionnel (banner-design) */}
      <section className="relative overflow-hidden border-b border-[var(--color-border)] bg-white">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-[var(--color-primary)]"
          aria-hidden="true"
        />
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Colonne texte */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-[var(--color-primary-soft)] px-3.5 py-1.5 text-xs font-bold text-[var(--color-primary)]">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  Partenaire officiel {CABEX_COMPANY.partnerName} ·{' '}
                  {CABEX_COMPANY.territory}
                </span>
              </div>

              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[var(--color-ink)] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.14]">
                Certification ISO internationale, rigueur d’audit et proximité
                industrielle en Algérie
              </h1>

              <p className="mt-5 text-base leading-relaxed text-[var(--color-ink-secondary)] sm:text-lg">
                <strong>{CABEX_COMPANY.legalName}</strong> accompagne les
                entreprises algériennes dans l’obtention et le maintien de
                certifications reconnues mondialement selon les normes ISO et
                référentiels sectoriels.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  to="/demande-certification"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-6 py-3.5 text-sm font-bold text-white shadow-[var(--shadow-sm)] transition-colors hover:bg-[var(--btn-primary-hover)]"
                >
                  <span>Demander une certification</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/certifications"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--color-border-strong)] bg-white px-6 py-3.5 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:bg-[var(--color-surface-muted)]"
                >
                  <span>Découvrir nos normes ISO</span>
                </Link>
              </div>

              {/* Preuves clés */}
              <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-[var(--color-border)] pt-6">
                <div>
                  <dt className="text-xs font-medium text-[var(--color-ink-muted)]">
                    Référentiels ISO
                  </dt>
                  <dd className="mt-1 text-xl font-extrabold text-[var(--color-ink)]">
                    7 normes
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[var(--color-ink-muted)]">
                    Cycle d’audit
                  </dt>
                  <dd className="mt-1 text-xl font-extrabold text-[var(--color-ink)]">
                    3 ans
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[var(--color-ink-muted)]">
                    Portée
                  </dt>
                  <dd className="mt-1 text-xl font-extrabold text-[var(--color-primary)]">
                    IAF / ASIB
                  </dd>
                </div>
              </dl>
            </div>

            {/* Colonne visuelle structurée */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl border border-[var(--color-border)] bg-[var(--cabex-navy-900)] p-2 shadow-[var(--shadow-md)]">
                <img
                  src={`${import.meta.env.BASE_URL}images/hero-certification.svg`}
                  alt="Architecture d'audit et de certification ISO EURL CAB.EX Certification"
                  width={800}
                  height={500}
                  fetchPriority="high"
                  className="h-auto w-full rounded-xl"
                />
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-900/90 px-4 py-3 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-2 font-semibold text-white">
                    <FileCheck2 className="h-4 w-4 text-sky-400" aria-hidden="true" />
                    Fiche de Renseignements {CABEX_COMPANY.docRefs.fiche}
                  </span>
                  <span>Validité internationale · Audits Phase 1 &amp; 2</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Bandeau de reconnaissance internationale */}
      <section
        aria-label="Accréditations et reconnaissances internationales"
        className="border-b border-[var(--color-border)] bg-[var(--color-surface-muted)]"
      >
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-md">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
                Organisme certificateur partenaire
              </p>
              <p className="mt-1 text-sm font-bold text-[var(--color-ink)]">
                {CABEX_COMPANY.partnerName} — Reconnaissances internationales
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:gap-4">
              {ACCREDITATIONS.map((acc) => (
                <div
                  key={acc.name}
                  className="rounded-lg border border-[var(--color-border)] bg-white px-4 py-3"
                >
                  <p className="text-sm font-extrabold text-[var(--color-ink)]">
                    {acc.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--color-ink-muted)]">
                    {acc.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Aperçu interactif des normes ISO */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Domaines de certification"
            title="Des référentiels ISO adaptés à vos enjeux opérationnels"
            description="Sélectionnez un domaine pour explorer les normes délivrées en Algérie via B-ADVANCY et initier votre demande de certification."
          />
          <Link
            to="/certifications"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[var(--color-primary)] hover:underline"
          >
            <span>Voir tous les services d’audit</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Filtres par catégorie */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Filtrer les normes ISO par domaine"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={active}
                className={`cursor-pointer rounded-lg border px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                  active
                    ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white'
                    : 'border-[var(--color-border)] bg-white text-[var(--color-ink-secondary)] hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface-muted)]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Grille des normes */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredStandards.map((iso) => (
            <article
              key={iso.code}
              className="flex flex-col justify-between rounded-xl border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-xs)] transition-shadow hover:shadow-[var(--shadow-md)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-md bg-[var(--color-primary-soft)] px-2.5 py-1 text-xs font-extrabold text-[var(--color-primary)]">
                    {iso.code}
                  </span>
                  <span className="text-xs font-semibold text-[var(--color-ink-muted)]">
                    {iso.category}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-[var(--color-ink)]">
                  {iso.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  {iso.summary}
                </p>
                <ul className="mt-4 space-y-1.5 border-t border-[var(--color-border)] pt-4 text-xs text-[var(--color-ink-secondary)]">
                  {iso.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-primary)]"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-2">
                <Link
                  to={`/demande-certification?norme=${encodeURIComponent(iso.code)}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] px-4 py-2.5 text-xs font-bold text-[var(--color-ink)] transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary)]"
                >
                  <span>Demander cette certification</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Processus de certification (Hairline isométrique interactif) */}
      <section className="border-y border-[var(--color-border)] bg-[var(--color-surface-muted)] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Méthodologie d’audit"
            title="Un cycle de certification structuré sur 3 ans"
            description="De l’audit initial en deux phases aux visites annuelles de surveillance et au renouvellement triennal, chaque étape respecte les standards d’impartialité B-ADVANCY."
          />
          <div className="mt-10">
            <CertificationCycleHairline />
          </div>
        </div>
      </section>

      {/* 5. Valeur ajoutée & Secteurs couverts */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="rounded-xl border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-xs)] lg:col-span-6 lg:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                <Award className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-extrabold text-[var(--color-ink)]">
                Valeur ajoutée pour votre entreprise
              </h2>
            </div>
            <ul className="mt-6 space-y-3.5">
              {ADDED_VALUES.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]"
                    aria-hidden="true"
                  />
                  <span className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-xs)] lg:col-span-6 lg:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-extrabold text-[var(--color-ink)]">
                Secteurs d’activité couverts en Algérie
              </h2>
            </div>
            <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {COVERED_SECTORS.map((sector) => (
                <div
                  key={sector}
                  className="flex items-center gap-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-3.5 py-2.5 text-sm font-medium text-[var(--color-ink-secondary)]"
                >
                  <Globe2
                    className="h-4 w-4 shrink-0 text-[var(--color-primary)]"
                    aria-hidden="true"
                  />
                  <span>{sector}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Bandeau CTA final */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <div className="rounded-2xl bg-[var(--cabex-navy-900)] px-6 py-10 text-white shadow-[var(--shadow-md)] sm:px-10 lg:flex lg:items-center lg:justify-between lg:py-12">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-300">
              <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
              <span>Fiche de Renseignements {CABEX_COMPANY.docRefs.fiche}</span>
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Prêt à initier votre démarche de certification ISO ?
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
              Complétez notre fiche de renseignements en ligne en 5 étapes
              structurées pour recevoir une proposition d’audit adaptée à votre
              effectif et à vos sites.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0">
            <Link
              to="/demande-certification"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-primary)] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
            >
              <span>Remplir la fiche en ligne</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-slate-800 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
            >
              <span>Nous contacter</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
