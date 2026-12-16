import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  EyeOff,
  Scale,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import {
  ACCREDITATIONS,
  CABEX_COMPANY,
  LOCAL_COMMITMENTS,
} from '../data/cabexData';

const IMPARTIALITY_PILLARS = [
  {
    icon: Scale,
    title: 'Indépendance de décision',
    description:
      'La décision de certification repose exclusivement sur les preuves objectives recueillies lors de l’audit, en toute indépendance vis-à-vis des intérêts commerciaux.',
  },
  {
    icon: ShieldCheck,
    title: 'Prévention des conflits d’intérêts',
    description:
      'Aucun auditeur ne peut évaluer un système de management à la conception duquel il aurait participé. La neutralité est vérifiée avant chaque mission.',
  },
  {
    icon: EyeOff,
    title: 'Confidentialité stricte',
    description:
      'Toutes les données techniques, organisationnelles et documentaires confiées via la fiche de renseignements ou lors des audits restent strictement confidentielles.',
  },
  {
    icon: Users,
    title: 'Qualification des auditeurs',
    description:
      'Nos audits s’appuient sur des auditeurs qualifiés selon les exigences sectorielles et les référentiels reconnus (Exemplar Global Inc.).',
  },
];

export function AboutPage() {
  return (
    <>
      {/* En-tête de page */}
      <section className="border-b border-[var(--color-border)] bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Présentation institutionnelle"
            title={`${CABEX_COMPANY.legalName} — Votre partenaire de confiance en Algérie`}
            description={`Représentant officiel en Algérie de l’organisme de certification international ${CABEX_COMPANY.partnerName}, nous accompagnons les organisations publiques et privées vers la conformité ISO.`}
          />
        </div>
      </section>

      {/* Présentation & Visuel impartialité */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <h2 className="text-2xl font-extrabold text-[var(--color-ink)]">
              Une alliance entre expertise locale algérienne et reconnaissance
              internationale
            </h2>
            <p className="text-base leading-relaxed text-[var(--color-ink-secondary)]">
              Basée à Dar El Beida (Alger), <strong>{CABEX_COMPANY.legalName}</strong>{' '}
              assure la représentation officielle de{' '}
              <strong>{CABEX_COMPANY.partnerName}</strong> sur l’ensemble du
              territoire algérien.
            </p>
            <p className="text-base leading-relaxed text-[var(--color-ink-secondary)]">
              Notre mission est de permettre aux entreprises industrielles et de
              services de faire évaluer et certifier leurs systèmes de
              management selon les normes ISO les plus exigeantes, tout en
              garantissant une proximité terrain et une réactivité optimale.
            </p>
            <div className="rounded-xl border border-[var(--color-border)] bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
                Reconnaissances de {CABEX_COMPANY.partnerShort}
              </p>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {ACCREDITATIONS.map((acc) => (
                  <div key={acc.name} className="flex items-start gap-2">
                    <Award
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-bold text-[var(--color-ink)]">
                        {acc.name}
                      </p>
                      <p className="text-xs text-[var(--color-ink-muted)]">
                        {acc.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[var(--color-border)] bg-white p-3 shadow-[var(--shadow-sm)]">
              <img
                src={`${import.meta.env.BASE_URL}images/impartiality-audit.svg`}
                alt="Gouvernance impartiale et audit documentaire CAB.EX Certification"
                width={640}
                height={480}
                loading="lazy"
                className="h-auto w-full rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Politique d'impartialité */}
      <section className="border-y border-[var(--color-border)] bg-white py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Déontologie & Gouvernance"
            title="Politique d’impartialité et de confidentialité"
            description="L’impartialité constitue le fondement de la valeur d’un certificat ISO. EURL CAB.EX applique strictement les principes d’objectivité, d’absence de conflit d’intérêts et de confidentialité."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {IMPARTIALITY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-primary)] text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[var(--color-ink)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Engagements locaux */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <SectionHeader
          eyebrow="Notre engagement en tant que représentant local"
          title="Quatre engagements opérationnels au service de vos audits"
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {LOCAL_COMMITMENTS.map((item, idx) => (
            <div
              key={item.title}
              className="rounded-xl border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-xs)]"
            >
              <span className="text-xs font-extrabold text-[var(--color-primary)]">
                0{idx + 1}
              </span>
              <h3 className="mt-2 flex items-center gap-2 text-lg font-bold text-[var(--color-ink)]">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-[var(--color-primary)]"
                  aria-hidden="true"
                />
                <span>{item.title}</span>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-blue-200 bg-[var(--color-primary-soft)] p-6">
          <div>
            <h3 className="text-base font-bold text-[var(--color-ink)]">
              Vous souhaitez planifier un audit initial ou un transfert de
              certificat ?
            </h3>
            <p className="mt-1 text-sm text-[var(--color-ink-secondary)]">
              Transmettez votre fiche de renseignements en ligne pour une étude
              rapide de votre périmètre.
            </p>
          </div>
          <Link
            to="/demande-certification"
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[var(--btn-primary-hover)]"
          >
            <span>Demander une certification</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
