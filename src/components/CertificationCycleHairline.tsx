import { useState } from 'react';
import { ArrowRight, CheckCircle2, RefreshCw, ShieldCheck } from 'lucide-react';

interface PhaseSpec {
  id: 'initial' | 'surveillance' | 'renouvellement';
  step: string;
  title: string;
  duration: string;
  readout: string;
  details: string[];
}

const PHASES: PhaseSpec[] = [
  {
    id: 'initial',
    step: '01',
    title: 'Certification initiale',
    duration: '1er cycle · Phases 1 & 2',
    readout: 'Phase 1 (revue documentaire) suivie de la Phase 2 (audit sur site et délivrance du certificat).',
    details: [
      'Analyse de la Fiche de Renseignements (EN/CR/001-00)',
      'Audit de phase 1 : revue du système documentaire',
      'Audit de phase 2 : vérification de mise en œuvre sur site',
      'Décision impartiale et émission du certificat B-ADVANCY',
    ],
  },
  {
    id: 'surveillance',
    step: '02',
    title: 'Audits de surveillance',
    duration: 'Année 1 & Année 2',
    readout: 'Contrôles périodiques annuels garantissant le maintien et l’amélioration continue de la conformité.',
    details: [
      'Audit de surveillance Année 1 (suivi des processus clés)',
      'Audit de surveillance Année 2 (vérification des actions correctives)',
      'Maintien de la validité internationale sur IAF Cert Search',
      'Option d’audits combinés multi-normes ou à distance',
    ],
  },
  {
    id: 'renouvellement',
    step: '03',
    title: 'Audit de renouvellement',
    duration: 'Fin de cycle de 3 ans',
    readout: 'Réévaluation globale du système de management à l’échéance triennale pour reconduire la certification.',
    details: [
      'Revue complète de performance sur l’ensemble du cycle',
      'Réévaluation des évolutions de périmètre et de sites',
      'Reconduction officielle du certificat pour un nouveau cycle de 3 ans',
      'Possibilité d’audits fournisseurs complémentaires',
    ],
  },
];

/**
 * Illustration vectorielle isométrique interactive inspirée du style Hairline :
 * traits fins à géométrie arrondie, accent bleu #0068B0 au survol/sélection,
 * readout dynamique et accessibilité clavier complète.
 */
export function CertificationCycleHairline() {
  const [activeId, setActiveId] = useState<PhaseSpec['id']>('initial');
  const [pointerOffset, setPointerOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const activePhase = PHASES.find((p) => p.id === activeId) ?? PHASES[0];

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointerOffset({ x: nx * 5, y: ny * 4 });
  };

  const resetPointer = () => setPointerOffset({ x: 0, y: 0 });

  const getStroke = (id: PhaseSpec['id']) =>
    activeId === id ? '#0068B0' : '#94A3B8';

  const getStrokeWidth = (id: PhaseSpec['id']) =>
    activeId === id ? 2 : 1.35;

  const getElevation = (id: PhaseSpec['id'], factor: number) => {
    const baseLift = activeId === id ? -9 : 0;
    return `translate(${(pointerOffset.x * factor).toFixed(2)}, ${(baseLift + pointerOffset.y * factor).toFixed(2)})`;
  };

  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-sm)] lg:p-8">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        {/* Scène isométrique Hairline */}
        <div className="lg:col-span-7">
          <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-4 sm:p-6">
            <svg
              viewBox="0 0 600 320"
              className="h-auto w-full select-none"
              role="img"
              aria-label="Schéma isométrique du cycle de certification ISO en 3 étapes"
              onPointerMove={handlePointerMove}
              onPointerLeave={resetPointer}
            >
              {/* Plan de base discret */}
              <path
                d="M 60 220 L 300 100 L 540 220 L 300 300 Z"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="1"
                strokeDasharray="4 4"
              />

              {/* Connecteurs directionnels isométriques */}
              <path
                d="M 190 198 C 218 184, 232 178, 252 168"
                fill="none"
                stroke={activeId === 'surveillance' ? '#0068B0' : '#CBD5E1'}
                strokeWidth="1.4"
                strokeDasharray="4 3"
              />
              <path
                d="M 350 168 C 374 178, 392 186, 416 198"
                fill="none"
                stroke={activeId === 'renouvellement' ? '#0068B0' : '#CBD5E1'}
                strokeWidth="1.4"
                strokeDasharray="4 3"
              />
              <path
                d="M 412 246 C 350 278, 250 278, 188 246"
                fill="none"
                stroke={activeId === 'initial' ? '#0068B0' : '#CBD5E1'}
                strokeWidth="1.2"
                strokeDasharray="3 4"
              />

              {/* Bloc 1 : Audit Initial (Prisme bas + socle documentaire) */}
              <g
                className="cursor-pointer transition-transform duration-300 ease-out"
                transform={getElevation('initial', 0.8)}
                onClick={() => setActiveId('initial')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveId('initial');
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label="Sélectionner l'étape 1 : Certification initiale"
                aria-pressed={activeId === 'initial'}
              >
                {/* Face supérieure arrondie */}
                <path
                  d="M 92 184 L 152 154 L 212 184 L 152 214 Z"
                  fill="#FFFFFF"
                  stroke={getStroke('initial')}
                  strokeWidth={getStrokeWidth('initial')}
                  strokeLinejoin="round"
                />
                {/* Côtés du prisme */}
                <path
                  d="M 92 184 L 92 222 L 152 252 L 212 222 L 212 184"
                  fill="#F8FAFC"
                  fillOpacity="0.8"
                  stroke={getStroke('initial')}
                  strokeWidth={getStrokeWidth('initial')}
                  strokeLinejoin="round"
                />
                <line
                  x1="152"
                  y1="214"
                  x2="152"
                  y2="252"
                  stroke={getStroke('initial')}
                  strokeWidth={getStrokeWidth('initial')}
                />
                {/* Feuillet Phase 1 & Phase 2 posé sur le socle */}
                <path
                  d="M 122 178 L 152 163 L 182 178 L 152 193 Z"
                  fill={activeId === 'initial' ? '#EEF6FC' : '#FFFFFF'}
                  stroke={getStroke('initial')}
                  strokeWidth={getStrokeWidth('initial')}
                  strokeLinejoin="round"
                />
              </g>

              {/* Bloc 2 : Surveillance (Deux prismes jumeaux Année 1 & Année 2) */}
              <g
                className="cursor-pointer transition-transform duration-300 ease-out"
                transform={getElevation('surveillance', 1.15)}
                onClick={() => setActiveId('surveillance')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveId('surveillance');
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label="Sélectionner l'étape 2 : Audits de surveillance"
                aria-pressed={activeId === 'surveillance'}
              >
                {/* Pilier Année 1 */}
                <path
                  d="M 244 126 L 284 106 L 324 126 L 284 146 Z"
                  fill={activeId === 'surveillance' ? '#EEF6FC' : '#FFFFFF'}
                  stroke={getStroke('surveillance')}
                  strokeWidth={getStrokeWidth('surveillance')}
                  strokeLinejoin="round"
                />
                <path
                  d="M 244 126 L 244 188 L 284 208 L 324 188 L 324 126"
                  fill="#F8FAFC"
                  fillOpacity="0.85"
                  stroke={getStroke('surveillance')}
                  strokeWidth={getStrokeWidth('surveillance')}
                  strokeLinejoin="round"
                />
                <line
                  x1="284"
                  y1="146"
                  x2="284"
                  y2="208"
                  stroke={getStroke('surveillance')}
                  strokeWidth={getStrokeWidth('surveillance')}
                />
                {/* Pilier Année 2 */}
                <path
                  d="M 294 150 L 330 132 L 366 150 L 330 168 Z"
                  fill="#FFFFFF"
                  stroke={getStroke('surveillance')}
                  strokeWidth={getStrokeWidth('surveillance')}
                  strokeLinejoin="round"
                />
                <path
                  d="M 294 150 L 294 196 L 330 214 L 366 196 L 366 150"
                  fill="#F8FAFC"
                  fillOpacity="0.85"
                  stroke={getStroke('surveillance')}
                  strokeWidth={getStrokeWidth('surveillance')}
                  strokeLinejoin="round"
                />
                <line
                  x1="330"
                  y1="168"
                  x2="330"
                  y2="214"
                  stroke={getStroke('surveillance')}
                  strokeWidth={getStrokeWidth('surveillance')}
                />
              </g>

              {/* Bloc 3 : Renouvellement (Couronne cylindrique isométrique) */}
              <g
                className="cursor-pointer transition-transform duration-300 ease-out"
                transform={getElevation('renouvellement', 0.9)}
                onClick={() => setActiveId('renouvellement')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveId('renouvellement');
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label="Sélectionner l'étape 3 : Audit de renouvellement"
                aria-pressed={activeId === 'renouvellement'}
              >
                <path
                  d="M 392 184 L 452 154 L 512 184 L 452 214 Z"
                  fill="#FFFFFF"
                  stroke={getStroke('renouvellement')}
                  strokeWidth={getStrokeWidth('renouvellement')}
                  strokeLinejoin="round"
                />
                <path
                  d="M 392 184 L 392 222 L 452 252 L 512 222 L 512 184"
                  fill="#F8FAFC"
                  fillOpacity="0.85"
                  stroke={getStroke('renouvellement')}
                  strokeWidth={getStrokeWidth('renouvellement')}
                  strokeLinejoin="round"
                />
                <line
                  x1="452"
                  y1="214"
                  x2="452"
                  y2="252"
                  stroke={getStroke('renouvellement')}
                  strokeWidth={getStrokeWidth('renouvellement')}
                />
                {/* Anneau isométrique de cycle 3 ans */}
                <ellipse
                  cx="452"
                  cy="184"
                  rx="30"
                  ry="16"
                  fill={activeId === 'renouvellement' ? '#EEF6FC' : '#FFFFFF'}
                  stroke={getStroke('renouvellement')}
                  strokeWidth={getStrokeWidth('renouvellement')}
                />
                <ellipse
                  cx="452"
                  cy="184"
                  rx="13"
                  ry="7"
                  fill="none"
                  stroke={getStroke('renouvellement')}
                  strokeWidth={getStrokeWidth('renouvellement')}
                />
              </g>
            </svg>

            {/* Read-out Hairline sous la scène */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border)] pt-3 text-xs text-[var(--color-ink-muted)]">
              <span className="font-semibold text-[var(--color-ink)]">
                Étape {activePhase.step} — {activePhase.title}
              </span>
              <span>{activePhase.duration}</span>
            </div>
            <p className="mt-1 text-sm text-[var(--color-ink-secondary)]">
              {activePhase.readout}
            </p>
          </div>
        </div>

        {/* Sélecteur structuré des 3 phases */}
        <div className="space-y-3 lg:col-span-5">
          {PHASES.map((phase) => {
            const selected = phase.id === activeId;
            return (
              <button
                key={phase.id}
                type="button"
                onClick={() => setActiveId(phase.id)}
                aria-pressed={selected}
                className={`w-full cursor-pointer rounded-lg border p-4 text-left transition-colors ${
                  selected
                    ? 'border-[var(--color-primary)] bg-[var(--color-primary-soft)]'
                    : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface-subtle)]'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-md text-xs font-bold ${
                        selected
                          ? 'bg-[var(--color-primary)] text-white'
                          : 'bg-[var(--color-surface-muted)] text-[var(--color-ink-secondary)]'
                      }`}
                    >
                      {phase.step}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[var(--color-ink)]">
                        {phase.title}
                      </h3>
                      <p className="text-xs font-medium text-[var(--color-ink-muted)]">
                        {phase.duration}
                      </p>
                    </div>
                  </div>
                  {phase.id === 'initial' && (
                    <ShieldCheck className={`h-4 w-4 ${selected ? 'text-[var(--color-primary)]' : 'text-slate-400'}`} aria-hidden="true" />
                  )}
                  {phase.id === 'surveillance' && (
                    <CheckCircle2 className={`h-4 w-4 ${selected ? 'text-[var(--color-primary)]' : 'text-slate-400'}`} aria-hidden="true" />
                  )}
                  {phase.id === 'renouvellement' && (
                    <RefreshCw className={`h-4 w-4 ${selected ? 'text-[var(--color-primary)]' : 'text-slate-400'}`} aria-hidden="true" />
                  )}
                </div>

                {selected && (
                  <ul className="mt-3 space-y-1.5 border-t border-blue-200/70 pt-3 text-xs text-[var(--color-ink-secondary)]">
                    {phase.details.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
