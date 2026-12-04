import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { CABEX_COMPANY } from '../data/cabexData';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactPage() {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = 'Veuillez saisir votre nom complet.';
    if (!EMAIL_RE.test(email.trim()))
      nextErrors.email = 'Veuillez saisir un e-mail valide.';
    if (!message.trim() || message.trim().length < 10)
      nextErrors.message = 'Veuillez rédiger un message d’au moins 10 caractères.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setSent(true);
  };

  const mailtoUrl = `mailto:${CABEX_COMPANY.primaryEmail}?subject=${encodeURIComponent(
    `[Contact Site Web] ${company || name}`
  )}&body=${encodeURIComponent(
    `Nom : ${name}\nEntreprise : ${company}\nTéléphone : ${phone}\nEmail : ${email}\n\nMessage :\n${message}`
  )}`;

  return (
    <>
      <section className="border-b border-[var(--color-border)] bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Contact officiel"
            title="Échanger avec notre équipe en Algérie"
            description="Pour toute question relative à une norme ISO, un audit de transfert ou le suivi de votre dossier, contactez notre bureau d’Alger."
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Coordonnées officielles */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-xs)]">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
                {CABEX_COMPANY.subtitle}
              </p>
              <h2 className="mt-1 text-xl font-extrabold text-[var(--color-ink)]">
                {CABEX_COMPANY.legalName}
              </h2>
              <p className="mt-1 text-xs font-medium text-[var(--color-ink-muted)]">
                Partenaire officiel de {CABEX_COMPANY.partnerName}
              </p>

              <ul className="mt-6 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold text-[var(--color-ink)]">Siège Social</p>
                    <p className="text-[var(--color-ink-secondary)]">
                      {CABEX_COMPANY.address}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold text-[var(--color-ink)]">
                      Téléphones / Mobiles
                    </p>
                    <div className="mt-1 flex flex-col space-y-1">
                      {CABEX_COMPANY.phones.map((tel) => (
                        <a
                          key={tel}
                          href={`tel:${tel.replace(/[^+\d]/g, '')}`}
                          className="text-[var(--color-ink-secondary)] hover:text-[var(--color-primary)]"
                        >
                          {tel}
                        </a>
                      ))}
                    </div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold text-[var(--color-ink)]">
                      Adresses e-mail
                    </p>
                    <div className="mt-1 flex flex-col space-y-1">
                      {CABEX_COMPANY.emails.map((mail) => (
                        <a
                          key={mail}
                          href={`mailto:${mail}`}
                          className="text-[var(--color-ink-secondary)] hover:text-[var(--color-primary)]"
                        >
                          {mail}
                        </a>
                      ))}
                    </div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Globe
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold text-[var(--color-ink)]">Site web</p>
                    <p className="text-[var(--color-ink-secondary)]">
                      {CABEX_COMPANY.website}
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-blue-200 bg-[var(--color-primary-soft)] p-5">
              <h3 className="text-sm font-bold text-[var(--color-ink)]">
                Besoin d’un devis chiffré de certification ?
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--color-ink-secondary)]">
                Utilisez directement la Fiche de Renseignements officielle (
                {CABEX_COMPANY.docRefs.fiche}) pour nous transmettre vos
                effectifs, sites et normes visées.
              </p>
              <Link
                to="/demande-certification"
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[var(--btn-primary-hover)]"
              >
                <span>Accéder à la fiche en ligne</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Formulaire rapide */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-sm)] sm:p-8">
              <h2 className="text-xl font-extrabold text-[var(--color-ink)]">
                Message rapide
              </h2>
              <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
                Notre équipe vous répond dans les meilleurs délais ouvrés.
              </p>

              {sent ? (
                <div className="mt-6 rounded-xl border border-emerald-200 bg-[var(--color-success-bg)] p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[var(--color-success)]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-base font-bold text-[var(--color-ink)]">
                        Message préparé avec succès
                      </h3>
                      <p className="mt-1 text-sm text-[var(--color-ink-secondary)]">
                        Vous pouvez transmettre ce message via votre client mail
                        vers <strong>{CABEX_COMPANY.primaryEmail}</strong>.
                      </p>
                      <div className="mt-4 flex flex-wrap gap-3">
                        <a
                          href={mailtoUrl}
                          className="inline-flex items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-4 py-2.5 text-xs font-bold text-white hover:bg-[var(--btn-primary-hover)]"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          <span>Ouvrir dans la messagerie</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => setSent(false)}
                          className="cursor-pointer rounded-lg border border-[var(--color-border-strong)] bg-white px-4 py-2.5 text-xs font-semibold text-[var(--color-ink)]"
                        >
                          Modifier le message
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-[var(--color-ink)]"
                      >
                        Nom complet <span className="text-[var(--color-danger)]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        maxLength={100}
                        value={name}
                        onChange={(e) => setName(e.target.value.replace(/[<>]/g, ''))}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-err' : undefined}
                        className="mt-2 w-full rounded-lg border border-[var(--input-border)] bg-white px-3.5 py-2.5 text-sm focus:border-[var(--input-focus)] focus:outline-none"
                      />
                      {errors.name && (
                        <p id="contact-name-err" className="mt-1 text-xs font-medium text-[var(--color-danger)]">
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-sm font-semibold text-[var(--color-ink)]"
                      >
                        Entreprise / Organisme
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        maxLength={120}
                        value={company}
                        onChange={(e) => setCompany(e.target.value.replace(/[<>]/g, ''))}
                        className="mt-2 w-full rounded-lg border border-[var(--input-border)] bg-white px-3.5 py-2.5 text-sm focus:border-[var(--input-focus)] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-[var(--color-ink)]"
                      >
                        Email <span className="text-[var(--color-danger)]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        maxLength={120}
                        value={email}
                        onChange={(e) => setEmail(e.target.value.replace(/[<>]/g, ''))}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-err' : undefined}
                        className="mt-2 w-full rounded-lg border border-[var(--input-border)] bg-white px-3.5 py-2.5 text-sm focus:border-[var(--input-focus)] focus:outline-none"
                      />
                      {errors.email && (
                        <p id="contact-email-err" className="mt-1 text-xs font-medium text-[var(--color-danger)]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-semibold text-[var(--color-ink)]"
                      >
                        Téléphone
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        maxLength={30}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/[<>]/g, ''))}
                        className="mt-2 w-full rounded-lg border border-[var(--input-border)] bg-white px-3.5 py-2.5 text-sm focus:border-[var(--input-focus)] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-[var(--color-ink)]"
                    >
                      Objet et message <span className="text-[var(--color-danger)]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      maxLength={1500}
                      value={message}
                      onChange={(e) => setMessage(e.target.value.replace(/[<>]/g, ''))}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-msg-err' : undefined}
                      placeholder="Précisez votre besoin d’information, la norme visée ou votre demande de rendez-vous..."
                      className="mt-2 w-full rounded-lg border border-[var(--input-border)] bg-white px-3.5 py-2.5 text-sm focus:border-[var(--input-focus)] focus:outline-none"
                    />
                    {errors.message && (
                      <p id="contact-msg-err" className="mt-1 text-xs font-medium text-[var(--color-danger)]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[var(--btn-primary-bg)] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[var(--btn-primary-hover)]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Préparer l’envoi</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
