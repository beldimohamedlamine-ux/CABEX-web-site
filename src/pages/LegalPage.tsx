import { SectionHeader } from '../components/SectionHeader';
import { CABEX_COMPANY } from '../data/cabexData';

export function LegalPage() {
  return (
    <>
      <section className="border-b border-[var(--color-border)] bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Cadre réglementaire"
            title="Mentions légales, Impartialité & Confidentialité"
            description="Informations institutionnelles officielles de EURL CAB.EX Certification."
          />
        </div>
      </section>

      <section className="mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <article className="rounded-xl border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-xs)]">
          <h2 className="text-lg font-extrabold text-[var(--color-ink)]">
            1. Éditeur du site
          </h2>
          <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold text-[var(--color-ink-muted)]">
                Raison sociale
              </dt>
              <dd className="font-bold text-[var(--color-ink)]">
                {CABEX_COMPANY.legalName}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-[var(--color-ink-muted)]">
                Représentation
              </dt>
              <dd className="font-semibold text-[var(--color-ink)]">
                Partenaire officiel de {CABEX_COMPANY.partnerName}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-[var(--color-ink-muted)]">
                Siège social
              </dt>
              <dd className="text-[var(--color-ink-secondary)]">
                {CABEX_COMPANY.address}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-[var(--color-ink-muted)]">
                Contacts officiels
              </dt>
              <dd className="text-[var(--color-ink-secondary)]">
                {CABEX_COMPANY.phones[0]} · {CABEX_COMPANY.primaryEmail}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-[var(--color-ink-muted)]">
                Registre de Commerce (RC)
              </dt>
              <dd className="font-mono text-xs text-[var(--color-ink-muted)]">
                {CABEX_COMPANY.legalPlaceholders.rc}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-[var(--color-ink-muted)]">
                NIF / NIS / Article d’imposition
              </dt>
              <dd className="font-mono text-xs text-[var(--color-ink-muted)]">
                NIF : {CABEX_COMPANY.legalPlaceholders.nif} · NIS :{' '}
                {CABEX_COMPANY.legalPlaceholders.nis}
              </dd>
            </div>
          </dl>
        </article>

        <article className="rounded-xl border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-xs)]">
          <h2 className="text-lg font-extrabold text-[var(--color-ink)]">
            2. Engagement d’impartialité et de neutralité
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
            En qualité de représentant de {CABEX_COMPANY.partnerName},{' '}
            {CABEX_COMPANY.legalName} s’engage à conduire l’ensemble de ses
            activités de certification et d’audit avec impartialité, objectivité
            et rigueur. Aucune pression commerciale, financière ou externe ne
            peut influencer la décision de certification.
          </p>
        </article>

        <article className="rounded-xl border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-xs)]">
          <h2 className="text-lg font-extrabold text-[var(--color-ink)]">
            3. Protection des données et confidentialité (Fiche{' '}
            {CABEX_COMPANY.docRefs.fiche})
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-secondary)]">
            Les informations saisies dans le formulaire de demande de
            certification sont exclusivement destinées à l’étude de votre
            périmètre d’audit et à l’établissement d’une proposition
            contractuelle. Aucune donnée n’est transmise à des tiers non
            autorisés. Le brouillon enregistré localement sur votre navigateur
            peut être effacé à tout moment via le bouton « Effacer » du
            formulaire.
          </p>
        </article>
      </section>
    </>
  );
}
