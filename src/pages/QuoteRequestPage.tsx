import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Edit3,
  FileText,
  Mail,
  Printer,
  RotateCcw,
  Save,
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { AUDIT_SERVICES, CABEX_COMPANY, ISO_STANDARDS } from '../data/cabexData';

const STORAGE_KEY = 'cabex_en_cr_001_draft';

interface QuoteFormData {
  // Étape 1 : Entreprise
  raisonSociale: string;
  adresse: string;
  emailEntreprise: string;
  telephoneEntreprise: string;
  domaineActivite: string;
  dateCreation: string;
  anneesExperience: string;
  // Étape 2 : Représentée par
  repNom: string;
  repPrenom: string;
  repFonction: string;
  repTelephone: string;
  repEmail: string;
  // Étape 3 : Effectifs & Sites
  totalEmployes: string;
  employesCadres: string;
  nombreSites: string;
  structuresActivites: string;
  // Étape 4 : Certifications & Périmètre
  certifications: string[];
  autreCertificationCheck: boolean;
  autreCertification: string;
  typePrestation: string;
  maturiteSmq: string;
  autresInformations: string;
  referencesClients: string;
  // Étape 5 : Validation Fiche EN/CR/001-00
  faitPar: string;
  dateFiche: string;
}

const getTodayIso = () => new Date().toISOString().slice(0, 10);

const INITIAL_DATA: QuoteFormData = {
  raisonSociale: '',
  adresse: '',
  emailEntreprise: '',
  telephoneEntreprise: '',
  domaineActivite: '',
  dateCreation: '',
  anneesExperience: '',
  repNom: '',
  repPrenom: '',
  repFonction: '',
  repTelephone: '',
  repEmail: '',
  totalEmployes: '',
  employesCadres: '',
  nombreSites: '1',
  structuresActivites: '',
  certifications: [],
  autreCertificationCheck: false,
  autreCertification: '',
  typePrestation: 'Certification initiale',
  maturiteSmq: 'Système déjà documenté / en cours d’audit interne',
  autresInformations: '',
  referencesClients: '',
  faitPar: '',
  dateFiche: getTodayIso(),
};

const STEPS = [
  { id: 1, title: 'Entreprise', subtitle: 'Identification légale' },
  { id: 2, title: 'Représentant', subtitle: 'Interlocuteur dédié' },
  { id: 3, title: 'Effectifs & Sites', subtitle: 'Périmètre humain' },
  { id: 4, title: 'Certifications', subtitle: 'Normes & SMQ' },
  { id: 5, title: 'Récapitulatif', subtitle: 'Validation EN/CR/001-00' },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d\s().-]{7,25}$/;

function sanitizeText(value: string, maxLen: number): string {
  return value.replace(/[<>]/g, '').slice(0, maxLen);
}

export function QuoteRequestPage() {
  const [searchParams] = useSearchParams();
  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const [formData, setFormData] = useState<QuoteFormData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<QuoteFormData>;
        return {
          ...INITIAL_DATA,
          ...parsed,
          certifications: Array.isArray(parsed.certifications)
            ? parsed.certifications
            : [],
          dateFiche: parsed.dateFiche || getTodayIso(),
        };
      }
    } catch {
      // Ignore malformed localStorage
    }
    return INITIAL_DATA;
  });

  // Pré-sélection via query param ?norme=ISO%209001:2015
  useEffect(() => {
    const preselectedNorme = searchParams.get('norme');
    if (
      preselectedNorme &&
      ISO_STANDARDS.some((s) => s.code === preselectedNorme)
    ) {
      setFormData((prev) =>
        prev.certifications.includes(preselectedNorme)
          ? prev
          : { ...prev, certifications: [...prev.certifications, preselectedNorme] }
      );
    }
  }, [searchParams]);

  // Sauvegarde automatique locale
  useEffect(() => {
    if (submittedRef) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
    } catch {
      // Ignore storage quota errors
    }
  }, [formData, submittedRef]);

  const updateField = <K extends keyof QuoteFormData>(
    key: K,
    value: QuoteFormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const toggleCertification = (code: string) => {
    setFormData((prev) => {
      const exists = prev.certifications.includes(code);
      const next = exists
        ? prev.certifications.filter((c) => c !== code)
        : [...prev.certifications, code];
      return { ...prev, certifications: next };
    });
    setErrors((prev) => {
      if (!prev.certifications) return prev;
      const next = { ...prev };
      delete next.certifications;
      return next;
    });
  };

  const validateStep = (step: number): Record<string, string> => {
    const e: Record<string, string> = {};

    if (step === 1) {
      if (!formData.raisonSociale.trim())
        e.raisonSociale = 'Veuillez saisir la raison sociale de l’entreprise.';
      if (!formData.adresse.trim())
        e.adresse = 'Veuillez saisir l’adresse complète du siège ou site.';
      if (!EMAIL_RE.test(formData.emailEntreprise.trim()))
        e.emailEntreprise = 'Veuillez saisir une adresse e-mail professionnelle valide.';
      if (!PHONE_RE.test(formData.telephoneEntreprise.trim()))
        e.telephoneEntreprise = 'Veuillez saisir un numéro de téléphone valide.';
      if (!formData.domaineActivite.trim())
        e.domaineActivite = 'Veuillez préciser le domaine d’activité.';
      if (
        formData.anneesExperience.trim() &&
        (Number(formData.anneesExperience) < 0 ||
          Number(formData.anneesExperience) > 200)
      ) {
        e.anneesExperience = 'Nombre d’années d’expérience invalide.';
      }
    }

    if (step === 2) {
      if (!formData.repNom.trim()) e.repNom = 'Veuillez indiquer le nom du représentant.';
      if (!formData.repPrenom.trim())
        e.repPrenom = 'Veuillez indiquer le prénom du représentant.';
      if (!formData.repFonction.trim())
        e.repFonction = 'Veuillez indiquer la fonction du représentant.';
      if (!PHONE_RE.test(formData.repTelephone.trim()))
        e.repTelephone = 'Veuillez saisir un numéro mobile ou téléphone valide.';
      if (!EMAIL_RE.test(formData.repEmail.trim()))
        e.repEmail = 'Veuillez saisir un e-mail valide pour le représentant.';
    }

    if (step === 3) {
      const total = Number(formData.totalEmployes);
      const cadres = Number(formData.employesCadres);
      const sites = Number(formData.nombreSites);

      if (!formData.totalEmployes.trim() || Number.isNaN(total) || total < 1) {
        e.totalEmployes = 'Veuillez saisir un effectif total supérieur ou égal à 1.';
      }
      if (
        formData.employesCadres.trim() &&
        (Number.isNaN(cadres) || cadres < 0 || (!Number.isNaN(total) && cadres > total))
      ) {
        e.employesCadres =
          'Le nombre de cadres ne peut pas dépasser l’effectif total.';
      }
      if (!formData.nombreSites.trim() || Number.isNaN(sites) || sites < 1) {
        e.nombreSites = 'Veuillez indiquer au moins 1 site concerné.';
      }
      if (!formData.structuresActivites.trim()) {
        e.structuresActivites =
          'Veuillez décrire les différentes structures ou activités concernées.';
      }
    }

    if (step === 4) {
      if (
        formData.certifications.length === 0 &&
        !(formData.autreCertificationCheck && formData.autreCertification.trim())
      ) {
        e.certifications =
          'Sélectionnez au moins une norme ISO ou précisez un autre référentiel.';
      }
      if (formData.autreCertificationCheck && !formData.autreCertification.trim()) {
        e.autreCertification = 'Veuillez préciser le référentiel souhaité.';
      }
    }

    if (step === 5) {
      if (!formData.faitPar.trim()) {
        e.faitPar = 'Veuillez saisir le nom et prénom du signataire de la fiche.';
      }
      if (!formData.dateFiche) {
        e.dateFiche = 'Veuillez confirmer la date de la demande.';
      }
    }

    return e;
  };

  const handleNext = () => {
    const stepErrors = validateStep(currentStep);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    setCurrentStep((prev) => Math.min(5, prev + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setErrors({});
    setCurrentStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    for (let s = 1; s <= 5; s++) {
      const stepErrors = validateStep(s);
      if (Object.keys(stepErrors).length > 0) {
        setCurrentStep(s);
        setErrors(stepErrors);
        return;
      }
    }
    const randomCode = String(Math.floor(1000 + Math.random() * 9000));
    const reference = `CABEX-${new Date().getFullYear()}-${randomCode}`;
    setSubmittedRef(reference);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const handleResetDraft = () => {
    setFormData({ ...INITIAL_DATA, dateFiche: getTodayIso() });
    setErrors({});
    setCurrentStep(1);
    setSubmittedRef(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const selectedStandardsSummary = useMemo(() => {
    const items = [...formData.certifications];
    if (formData.autreCertificationCheck && formData.autreCertification.trim()) {
      items.push(`Autre : ${formData.autreCertification.trim()}`);
    }
    return items;
  }, [
    formData.certifications,
    formData.autreCertificationCheck,
    formData.autreCertification,
  ]);

  const mailtoHref = useMemo(() => {
    const subject = `[${CABEX_COMPANY.docRefs.fiche}] Demande de certification ISO — ${formData.raisonSociale || 'Entreprise'}`;
    const bodyLines = [
      `Référence dossier : ${submittedRef ?? 'Brouillon en ligne'}`,
      `Document : Fiche de Renseignements ${CABEX_COMPANY.docRefs.fiche}`,
      '',
      '--- ENTREPRISE ---',
      `Raison sociale : ${formData.raisonSociale}`,
      `Adresse : ${formData.adresse}`,
      `Email : ${formData.emailEntreprise}`,
      `Téléphone : ${formData.telephoneEntreprise}`,
      `Domaine d'activité : ${formData.domaineActivite}`,
      `Date de création : ${formData.dateCreation || 'Non précisée'}`,
      `Années d'expérience : ${formData.anneesExperience || 'Non précisé'}`,
      '',
      '--- REPRÉSENTÉE PAR ---',
      `Nom & Prénom : ${formData.repNom} ${formData.repPrenom}`,
      `Fonction : ${formData.repFonction}`,
      `Tél / Mob. : ${formData.repTelephone}`,
      `Email : ${formData.repEmail}`,
      '',
      '--- EFFECTIFS & SITES ---',
      `Nombre total d'employés : ${formData.totalEmployes}`,
      `Nombre d'employés cadres : ${formData.employesCadres || 'Non précisé'}`,
      `Nombre de sites concernés : ${formData.nombreSites}`,
      `Structures / activités : ${formData.structuresActivites}`,
      '',
      '--- CERTIFICATIONS SOUHAITÉES ---',
      `Normes : ${selectedStandardsSummary.join(', ')}`,
      `Type de prestation : ${formData.typePrestation}`,
      `Maturité SMQ : ${formData.maturiteSmq}`,
      `Références clients : ${formData.referencesClients || 'Néant'}`,
      `Autres informations : ${formData.autresInformations || 'Néant'}`,
      '',
      `Fait par : ${formData.faitPar} — Le : ${formData.dateFiche}`,
    ];
    return `mailto:${CABEX_COMPANY.primaryEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
  }, [formData, selectedStandardsSummary, submittedRef]);

  const errorKeys = Object.keys(errors);

  return (
    <>
      <section className="no-print border-b border-[var(--color-border)] bg-white py-10 lg:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <SectionHeader
              eyebrow={`Fiche de Renseignements officielle · ${CABEX_COMPANY.docRefs.fiche}`}
              title="Demande de Certification & Pré-Audit ISO"
              description="Renseignez les informations de votre organisation afin d’obtenir une proposition technique et financière adaptée à votre périmètre."
            />
            {!submittedRef && (
              <div className="flex items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-subtle)] px-3 py-2 text-xs text-[var(--color-ink-muted)]">
                <Save className="h-3.5 w-3.5 text-[var(--color-primary)]" aria-hidden="true" />
                <span>Brouillon sauvegardé automatiquement</span>
              </div>
            )}
          </div>

          {/* Barre de progression multi-étapes */}
          {!submittedRef && (
            <nav aria-label="Étapes du formulaire" className="mt-8">
              <ol className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                {STEPS.map((step) => {
                  const isCurrent = step.id === currentStep;
                  const isDone = step.id < currentStep;
                  return (
                    <li
                      key={step.id}
                      aria-current={isCurrent ? 'step' : undefined}
                      className={`rounded-lg border px-3 py-2.5 transition-colors ${
                        isCurrent
                          ? 'border-[var(--color-primary)] bg-[var(--color-primary-soft)]'
                          : isDone
                          ? 'border-emerald-200 bg-emerald-50/70'
                          : 'border-[var(--color-border)] bg-[var(--color-surface-subtle)]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          if (step.id < currentStep) {
                            setErrors({});
                            setCurrentStep(step.id);
                          }
                        }}
                        disabled={step.id > currentStep}
                        className={`flex w-full items-center gap-2 text-left ${
                          step.id < currentStep ? 'cursor-pointer' : 'cursor-default'
                        }`}
                      >
                        <span
                          className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                            isCurrent
                              ? 'bg-[var(--color-primary)] text-white'
                              : isDone
                              ? 'bg-emerald-700 text-white'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {isDone ? '✓' : step.id}
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-xs font-bold text-[var(--color-ink)]">
                            {step.title}
                          </span>
                          <span className="block truncate text-[11px] text-[var(--color-ink-muted)]">
                            {step.subtitle}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </nav>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {submittedRef ? (
          /* Écran de confirmation & Fiche imprimable EN/CR/001-00 */
          <div className="print-container rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-sm)] sm:p-10">
            <div className="no-print mb-8 flex flex-col justify-between gap-4 rounded-xl border border-emerald-200 bg-[var(--color-success-bg)] p-5 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-6 w-6 shrink-0 text-[var(--color-success)]"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="text-lg font-extrabold text-[var(--color-ink)]">
                    Fiche de renseignements enregistrée — Réf. {submittedRef}
                  </h2>
                  <p className="mt-1 text-sm text-[var(--color-ink-secondary)]">
                    Votre dossier est prêt. Vous pouvez l’imprimer/exporter en
                    PDF ou ouvrir votre messagerie pour l’envoyer directement à{' '}
                    <strong>{CABEX_COMPANY.primaryEmail}</strong>.
                  </p>
                </div>
              </div>
            </div>

            <div className="no-print mb-8 flex flex-wrap gap-3">
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[var(--btn-primary-hover)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Envoyer par e-mail à {CABEX_COMPANY.primaryEmail}</span>
              </a>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--color-border-strong)] bg-white px-5 py-3 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:bg-[var(--color-surface-muted)]"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>Imprimer / PDF ({CABEX_COMPANY.docRefs.fiche})</span>
              </button>
              <button
                type="button"
                onClick={handleResetDraft}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-transparent px-4 py-3 text-sm font-semibold text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Nouvelle demande</span>
              </button>
            </div>

            {/* Aperçu officiel imprimable */}
            <div className="space-y-6 border-t border-[var(--color-border)] pt-6 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border)] pb-4">
                <div>
                  <p className="font-extrabold text-[var(--color-ink)]">
                    {CABEX_COMPANY.subtitle}
                  </p>
                  <p className="text-xs text-[var(--color-ink-muted)]">
                    Partenaire officiel de {CABEX_COMPANY.partnerName} ·{' '}
                    {CABEX_COMPANY.address}
                  </p>
                </div>
                <div className="text-right text-xs text-[var(--color-ink-muted)]">
                  <p className="font-bold text-[var(--color-ink)]">
                    {CABEX_COMPANY.docRefs.fiche}
                  </p>
                  <p>Dossier : {submittedRef}</p>
                </div>
              </div>

              <SummaryBlock formData={formData} selectedStandards={selectedStandardsSummary} />
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-sm)] sm:p-8"
          >
            {/* Résumé accessible des erreurs */}
            {errorKeys.length > 0 && (
              <div
                role="alert"
                className="mb-6 rounded-xl border border-red-200 bg-[var(--color-danger-bg)] p-4 text-sm text-[var(--color-danger)]"
              >
                <div className="flex items-center gap-2 font-bold">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    Veuillez corriger les {errorKeys.length} champ(s) ci-dessous
                    avant de continuer :
                  </span>
                </div>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-xs">
                  {errorKeys.map((key) => (
                    <li key={key}>{errors[key]}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* ÉTAPE 1 : ENTREPRISE */}
            {currentStep === 1 && (
              <fieldset className="space-y-6">
                <legend className="text-xl font-extrabold text-[var(--color-ink)]">
                  1. Identification de l’entreprise
                </legend>
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField
                    id="raisonSociale"
                    label="Raison sociale"
                    required
                    value={formData.raisonSociale}
                    error={errors.raisonSociale}
                    placeholder="Ex. SARL Industrie Algérie"
                    onChange={(v) => updateField('raisonSociale', sanitizeText(v, 150))}
                  />
                  <FormField
                    id="domaineActivite"
                    label="Domaine d’activité"
                    required
                    value={formData.domaineActivite}
                    error={errors.domaineActivite}
                    placeholder="Ex. Agroalimentaire, BTP, Pétrole & Gaz..."
                    onChange={(v) => updateField('domaineActivite', sanitizeText(v, 150))}
                  />
                  <div className="sm:col-span-2">
                    <FormField
                      id="adresse"
                      label="Adresse complète"
                      required
                      value={formData.adresse}
                      error={errors.adresse}
                      placeholder="Zone industrielle / Rue / Commune / Wilaya"
                      onChange={(v) => updateField('adresse', sanitizeText(v, 240))}
                    />
                  </div>
                  <FormField
                    id="emailEntreprise"
                    label="Email de l’entreprise"
                    type="email"
                    required
                    value={formData.emailEntreprise}
                    error={errors.emailEntreprise}
                    placeholder="contact@entreprise.dz"
                    onChange={(v) => updateField('emailEntreprise', sanitizeText(v, 120))}
                  />
                  <FormField
                    id="telephoneEntreprise"
                    label="Téléphone"
                    type="tel"
                    required
                    value={formData.telephoneEntreprise}
                    error={errors.telephoneEntreprise}
                    placeholder="+213 (0) 21 XX XX XX"
                    onChange={(v) => updateField('telephoneEntreprise', sanitizeText(v, 30))}
                  />
                  <FormField
                    id="dateCreation"
                    label="Date de création"
                    type="date"
                    value={formData.dateCreation}
                    error={errors.dateCreation}
                    onChange={(v) => updateField('dateCreation', v)}
                  />
                  <FormField
                    id="anneesExperience"
                    label="Nombre d’années d’expérience"
                    type="number"
                    min={0}
                    max={200}
                    value={formData.anneesExperience}
                    error={errors.anneesExperience}
                    placeholder="Ex. 12"
                    onChange={(v) => updateField('anneesExperience', v)}
                  />
                </div>
              </fieldset>
            )}

            {/* ÉTAPE 2 : REPRÉSENTÉE PAR */}
            {currentStep === 2 && (
              <fieldset className="space-y-6">
                <legend className="text-xl font-extrabold text-[var(--color-ink)]">
                  2. Représentée par (Contact principal)
                </legend>
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField
                    id="repNom"
                    label="Nom"
                    required
                    value={formData.repNom}
                    error={errors.repNom}
                    placeholder="Nom du responsable"
                    onChange={(v) => updateField('repNom', sanitizeText(v, 80))}
                  />
                  <FormField
                    id="repPrenom"
                    label="Prénom"
                    required
                    value={formData.repPrenom}
                    error={errors.repPrenom}
                    placeholder="Prénom du responsable"
                    onChange={(v) => updateField('repPrenom', sanitizeText(v, 80))}
                  />
                  <FormField
                    id="repFonction"
                    label="Fonction"
                    required
                    value={formData.repFonction}
                    error={errors.repFonction}
                    placeholder="Ex. Directeur Qualité / Gérant / Responsable QHSE"
                    onChange={(v) => updateField('repFonction', sanitizeText(v, 100))}
                  />
                  <FormField
                    id="repTelephone"
                    label="Tél / Mob."
                    type="tel"
                    required
                    value={formData.repTelephone}
                    error={errors.repTelephone}
                    placeholder="+213 (0) 5XX XX XX XX"
                    onChange={(v) => updateField('repTelephone', sanitizeText(v, 30))}
                  />
                  <div className="sm:col-span-2">
                    <FormField
                      id="repEmail"
                      label="Email du représentant"
                      type="email"
                      required
                      value={formData.repEmail}
                      error={errors.repEmail}
                      placeholder="prenom.nom@entreprise.dz"
                      onChange={(v) => updateField('repEmail', sanitizeText(v, 120))}
                    />
                  </div>
                </div>
              </fieldset>
            )}

            {/* ÉTAPE 3 : EFFECTIFS & SITES */}
            {currentStep === 3 && (
              <fieldset className="space-y-6">
                <legend className="text-xl font-extrabold text-[var(--color-ink)]">
                  3. Effectifs, Sites &amp; Structures de l’entreprise
                </legend>
                <div className="grid gap-5 sm:grid-cols-3">
                  <FormField
                    id="totalEmployes"
                    label="Nombre total d’employés"
                    type="number"
                    min={1}
                    max={500000}
                    required
                    value={formData.totalEmployes}
                    error={errors.totalEmployes}
                    placeholder="Ex. 85"
                    onChange={(v) => updateField('totalEmployes', v)}
                  />
                  <FormField
                    id="employesCadres"
                    label="Nombre d’employés cadres"
                    type="number"
                    min={0}
                    max={500000}
                    value={formData.employesCadres}
                    error={errors.employesCadres}
                    placeholder="Ex. 18"
                    onChange={(v) => updateField('employesCadres', v)}
                  />
                  <FormField
                    id="nombreSites"
                    label="Nombre de sites concernés"
                    type="number"
                    min={1}
                    max={500}
                    required
                    value={formData.nombreSites}
                    error={errors.nombreSites}
                    placeholder="Ex. 2"
                    onChange={(v) => updateField('nombreSites', v)}
                  />
                </div>

                <div>
                  <label
                    htmlFor="structuresActivites"
                    className="block text-sm font-semibold text-[var(--color-ink)]"
                  >
                    Merci d’indiquer les différentes structures ou activités de
                    l’entreprise <span className="text-[var(--color-danger)]">*</span>
                  </label>
                  <textarea
                    id="structuresActivites"
                    rows={4}
                    required
                    value={formData.structuresActivites}
                    onChange={(e) =>
                      updateField(
                        'structuresActivites',
                        sanitizeText(e.target.value, 1200)
                      )
                    }
                    aria-invalid={Boolean(errors.structuresActivites)}
                    aria-describedby={
                      errors.structuresActivites
                        ? 'structuresActivites-error'
                        : undefined
                    }
                    placeholder="Ex. Siège administratif à Alger, unité de production à Rouiba, entrepôt logistique à Oran..."
                    className="mt-2 w-full rounded-lg border border-[var(--input-border)] bg-[var(--input-bg)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] focus:border-[var(--input-focus)] focus:outline-none"
                  />
                  {errors.structuresActivites && (
                    <p
                      id="structuresActivites-error"
                      className="mt-1.5 text-xs font-medium text-[var(--color-danger)]"
                    >
                      {errors.structuresActivites}
                    </p>
                  )}
                </div>
              </fieldset>
            )}

            {/* ÉTAPE 4 : CERTIFICATIONS SOUHAITÉES & SMQ */}
            {currentStep === 4 && (
              <fieldset className="space-y-6">
                <legend className="text-xl font-extrabold text-[var(--color-ink)]">
                  4. Certifications souhaitées &amp; Informations complémentaires
                </legend>

                <div>
                  <p className="text-sm font-semibold text-[var(--color-ink)]">
                    Certifications souhaitées{' '}
                    <span className="text-[var(--color-danger)]">*</span>
                  </p>
                  <p className="mt-1 text-xs text-[var(--color-ink-muted)]">
                    Cochez une ou plusieurs normes (possibilité d’audit combiné).
                  </p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {ISO_STANDARDS.map((iso) => {
                      const checked = formData.certifications.includes(iso.code);
                      return (
                        <label
                          key={iso.code}
                          className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3.5 transition-colors ${
                            checked
                              ? 'border-[var(--color-primary)] bg-[var(--color-primary-soft)]'
                              : 'border-[var(--color-border)] bg-[var(--color-surface-subtle)] hover:border-[var(--color-border-strong)]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleCertification(iso.code)}
                            className="mt-1 h-4 w-4 rounded border-slate-300 text-[var(--color-primary)]"
                          />
                          <span>
                            <span className="block text-sm font-bold text-[var(--color-ink)]">
                              {iso.code}
                            </span>
                            <span className="block text-xs text-[var(--color-ink-muted)]">
                              {iso.title}
                            </span>
                          </span>
                        </label>
                      );
                    })}

                    <label
                      className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3.5 transition-colors ${
                        formData.autreCertificationCheck
                          ? 'border-[var(--color-primary)] bg-[var(--color-primary-soft)]'
                          : 'border-[var(--color-border)] bg-[var(--color-surface-subtle)] hover:border-[var(--color-border-strong)]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={formData.autreCertificationCheck}
                        onChange={(e) =>
                          updateField('autreCertificationCheck', e.target.checked)
                        }
                        className="mt-1 h-4 w-4 rounded border-slate-300 text-[var(--color-primary)]"
                      />
                      <span>
                        <span className="block text-sm font-bold text-[var(--color-ink)]">
                          Autre (Préciser)
                        </span>
                        <span className="block text-xs text-[var(--color-ink-muted)]">
                          Référentiel sectoriel ou norme spécifique
                        </span>
                      </span>
                    </label>
                  </div>

                  {errors.certifications && (
                    <p className="mt-2 text-xs font-medium text-[var(--color-danger)]">
                      {errors.certifications}
                    </p>
                  )}

                  {formData.autreCertificationCheck && (
                    <div className="mt-4">
                      <FormField
                        id="autreCertification"
                        label="Préciser l’autre certification souhaitée"
                        required
                        value={formData.autreCertification}
                        error={errors.autreCertification}
                        placeholder="Ex. ISO 22301, ISO 37001, référentiel client..."
                        onChange={(v) =>
                          updateField('autreCertification', sanitizeText(v, 140))
                        }
                      />
                    </div>
                  )}
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="typePrestation"
                      className="block text-sm font-semibold text-[var(--color-ink)]"
                    >
                      Type de prestation d’audit
                    </label>
                    <select
                      id="typePrestation"
                      value={formData.typePrestation}
                      onChange={(e) => updateField('typePrestation', e.target.value)}
                      className="mt-2 w-full rounded-lg border border-[var(--input-border)] bg-[var(--input-bg)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] focus:border-[var(--input-focus)] focus:outline-none"
                    >
                      {AUDIT_SERVICES.map((srv) => (
                        <option key={srv.id} value={srv.title}>
                          {srv.title} ({srv.subtitle})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="maturiteSmq"
                      className="block text-sm font-semibold text-[var(--color-ink)]"
                    >
                      Maturité du Système de Management (SMQ / HSE)
                    </label>
                    <select
                      id="maturiteSmq"
                      value={formData.maturiteSmq}
                      onChange={(e) => updateField('maturiteSmq', e.target.value)}
                      className="mt-2 w-full rounded-lg border border-[var(--input-border)] bg-[var(--input-bg)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] focus:border-[var(--input-focus)] focus:outline-none"
                    >
                      <option value="Système déjà documenté / en cours d’audit interne">
                        Système déjà documenté / en cours d’audit interne
                      </option>
                      <option value="Déploiement avancé (prêt sous 1 à 3 mois)">
                        Déploiement avancé (prêt sous 1 à 3 mois)
                      </option>
                      <option value="Démarrage du projet / Phase préparatoire">
                        Démarrage du projet / Phase préparatoire
                      </option>
                      <option value="Certificat existant (Demande de transfert ou renouvellement)">
                        Certificat existant (Demande de transfert ou renouvellement)
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="referencesClients"
                    className="block text-sm font-semibold text-[var(--color-ink)]"
                  >
                    Vos références (clients, projets ou certifications antérieures)
                  </label>
                  <textarea
                    id="referencesClients"
                    rows={3}
                    value={formData.referencesClients}
                    onChange={(e) =>
                      updateField(
                        'referencesClients',
                        sanitizeText(e.target.value, 1000)
                      )
                    }
                    placeholder="Optionnel : principaux donneurs d’ordre, certifications déjà détenues..."
                    className="mt-2 w-full rounded-lg border border-[var(--input-border)] bg-[var(--input-bg)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] focus:border-[var(--input-focus)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="autresInformations"
                    className="block text-sm font-semibold text-[var(--color-ink)]"
                  >
                    Autres informations que vous jugez nécessaires
                  </label>
                  <textarea
                    id="autresInformations"
                    rows={3}
                    value={formData.autresInformations}
                    onChange={(e) =>
                      updateField(
                        'autresInformations',
                        sanitizeText(e.target.value, 1000)
                      )
                    }
                    placeholder="Contraintes de calendrier, travail en équipes postées (3x8), exigences d’appel d’offres..."
                    className="mt-2 w-full rounded-lg border border-[var(--input-border)] bg-[var(--input-bg)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] focus:border-[var(--input-focus)] focus:outline-none"
                  />
                </div>
              </fieldset>
            )}

            {/* ÉTAPE 5 : RÉCAPITULATIF & VALIDATION */}
            {currentStep === 5 && (
              <div className="space-y-6">
                <div className="flex items-center gap-2">
                  <FileText
                    className="h-5 w-5 text-[var(--color-primary)]"
                    aria-hidden="true"
                  />
                  <h2 className="text-xl font-extrabold text-[var(--color-ink)]">
                    5. Récapitulatif &amp; Validation ({CABEX_COMPANY.docRefs.fiche})
                  </h2>
                </div>

                <SummaryBlock
                  formData={formData}
                  selectedStandards={selectedStandardsSummary}
                  onEditStep={(step) => {
                    setErrors({});
                    setCurrentStep(step);
                  }}
                />

                <div className="grid gap-5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-5 sm:grid-cols-2">
                  <FormField
                    id="faitPar"
                    label="Fait par (Nom et prénom)"
                    required
                    value={formData.faitPar}
                    error={errors.faitPar}
                    placeholder="Nom et prénom du déclarant"
                    onChange={(v) => updateField('faitPar', sanitizeText(v, 100))}
                  />
                  <FormField
                    id="dateFiche"
                    label="Date"
                    type="date"
                    required
                    value={formData.dateFiche}
                    error={errors.dateFiche}
                    onChange={(v) => updateField('dateFiche', v)}
                  />
                </div>
              </div>
            )}

            {/* Barre d'actions */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border)] pt-6">
              <div className="flex items-center gap-3">
                {currentStep > 1 && (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--color-border-strong)] bg-white px-4 py-2.5 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:bg-[var(--color-surface-muted)]"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Précédent</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleResetDraft}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-[var(--color-ink-muted)] hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-ink)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Effacer</span>
                </button>
              </div>

              {currentStep < 5 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-6 py-3 text-sm font-bold text-white shadow-[var(--shadow-xs)] transition-colors hover:bg-[var(--btn-primary-hover)]"
                >
                  <span>Étape suivante</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-6 py-3 text-sm font-bold text-white shadow-[var(--shadow-xs)] transition-colors hover:bg-[var(--btn-primary-hover)]"
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Valider la fiche de renseignements</span>
                </button>
              )}
            </div>
          </form>
        )}
      </section>
    </>
  );
}

interface FormFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
  error?: string;
  placeholder?: string;
  min?: number;
  max?: number;
}

function FormField({
  id,
  label,
  value,
  onChange,
  type = 'text',
  required = false,
  error,
  placeholder,
  min,
  max,
}: FormFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-semibold text-[var(--color-ink)]"
      >
        {label}{' '}
        {required && <span className="text-[var(--color-danger)]">*</span>}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        min={min}
        max={max}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`mt-2 w-full rounded-lg border bg-[var(--input-bg)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] focus:outline-none ${
          error
            ? 'border-[var(--color-danger)] focus:border-[var(--color-danger)]'
            : 'border-[var(--input-border)] focus:border-[var(--input-focus)]'
        }`}
      />
      {error && (
        <p
          id={`${id}-error`}
          className="mt-1.5 text-xs font-medium text-[var(--color-danger)]"
        >
          {error}
        </p>
      )}
    </div>
  );
}

function SummaryBlock({
  formData,
  selectedStandards,
  onEditStep,
}: {
  formData: QuoteFormData;
  selectedStandards: string[];
  onEditStep?: (step: number) => void;
}) {
  const sections = [
    {
      step: 1,
      title: 'Identification de l’entreprise',
      rows: [
        ['Raison sociale', formData.raisonSociale],
        ['Domaine d’activité', formData.domaineActivite],
        ['Adresse', formData.adresse],
        ['Email', formData.emailEntreprise],
        ['Téléphone', formData.telephoneEntreprise],
        ['Date de création', formData.dateCreation || 'Non précisée'],
        ['Années d’expérience', formData.anneesExperience || 'Non précisé'],
      ],
    },
    {
      step: 2,
      title: 'Représentant',
      rows: [
        ['Nom & Prénom', `${formData.repNom} ${formData.repPrenom}`.trim()],
        ['Fonction', formData.repFonction],
        ['Tél / Mob.', formData.repTelephone],
        ['Email', formData.repEmail],
      ],
    },
    {
      step: 3,
      title: 'Effectifs & Sites',
      rows: [
        ['Total employés', formData.totalEmployes],
        ['Employés cadres', formData.employesCadres || 'Non précisé'],
        ['Sites concernés', formData.nombreSites],
        ['Structures / activités', formData.structuresActivites],
      ],
    },
    {
      step: 4,
      title: 'Certifications & Périmètre',
      rows: [
        ['Certifications souhaitées', selectedStandards.join(' · ') || 'Aucune'],
        ['Prestation', formData.typePrestation],
        ['Maturité SMQ', formData.maturiteSmq],
        ['Vos références', formData.referencesClients || 'Néant'],
        ['Autres informations', formData.autresInformations || 'Néant'],
      ],
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {sections.map((sec) => (
        <div
          key={sec.step}
          className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-4"
        >
          <div className="flex items-center justify-between gap-2 border-b border-[var(--color-border)] pb-2.5">
            <h3 className="text-sm font-bold text-[var(--color-ink)]">
              {sec.title}
            </h3>
            {onEditStep && (
              <button
                type="button"
                onClick={() => onEditStep(sec.step)}
                className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[var(--color-primary)] hover:underline"
              >
                <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Modifier</span>
              </button>
            )}
          </div>
          <dl className="mt-3 space-y-2 text-xs">
            {sec.rows.map(([k, v]) => (
              <div key={k} className="grid grid-cols-12 gap-2">
                <dt className="col-span-5 font-medium text-[var(--color-ink-muted)]">
                  {k}
                </dt>
                <dd className="col-span-7 break-words font-semibold text-[var(--color-ink)]">
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}
