import { CheckCircle2, Mail, MapPin, Phone, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState, type FormEvent } from 'react';
import { ActionLink } from '../components/ActionLink';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ScopeBuilder } from '../components/ScopeBuilder';
import type { ServiceId } from '../content';
import { useRouter } from '../lib/router';
import { clearScopeDraft, formatScopeSummary, loadScopeDraft, type ScopePreset } from '../lib/scopeStore';
import { SITE_IMAGES } from '../lib/siteImages';

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  website: string; // honeypot
}

export function ContactPage() {
  const { content, query } = useRouter();
  const [showBuilder, setShowBuilder] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submittedNote, setSubmittedNote] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [form, setForm] = useState<FormState>({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: query.get('service') || 'connect',
    message: '',
    website: '',
  });

  useEffect(() => {
    const paramService = query.get('service');
    const draft = loadScopeDraft();

    setForm((prev) => ({
      ...prev,
      service:
        paramService && ['connect', 'compute', 'secure'].includes(paramService)
          ? paramService
          : draft?.services[0] || prev.service,
      message: prev.message || (draft ? formatScopeSummary(draft) : ''),
    }));
  }, [query]);

  const handleApplyScope = (draft: ScopePreset, formattedSummary: string) => {
    setForm((prev) => ({
      ...prev,
      service: draft.services[0] ?? prev.service,
      message: formattedSummary,
    }));
    setShowBuilder(false);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmittedNote(null);

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setErrorMsg('Please fill in your name, work email, and project details.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setErrorMsg('Please enter a valid work email address.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        note?: string;
      };

      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || content.contact.form.errorFallback);
      } else {
        setSubmittedNote(data.note || content.contact.form.successBody);
        clearScopeDraft();
        setForm({
          name: '',
          company: '',
          email: '',
          phone: '',
          service: 'connect',
          message: '',
          website: '',
        });
      }
    } catch {
      setErrorMsg(content.contact.form.errorFallback);
    } finally {
      setSubmitting(false);
    }
  };

  const fieldClass =
    'min-h-[48px] w-full rounded-[12px] border border-cloud bg-white px-4 text-[0.95rem] text-ink placeholder:text-slate-subtle transition-colors focus:border-blue-aa focus:outline-none';

  return (
    <div className="min-h-screen bg-white">
      <section className="px-3 pt-4 md:px-5">
        <div className="rounded-[24px] bg-[#F5F7FA] px-5 py-14 md:rounded-[32px] md:px-12 md:py-20">
          <div className="mx-auto max-w-[1280px]">
            <Breadcrumbs
              tone="light"
              items={[
                { label: content.nav.breadcrumbHome, href: '/' },
                { label: content.nav.contact },
              ]}
            />
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <h1 className="type-h1 text-ink">{content.contact.title}</h1>
                <p className="type-lead mt-4 text-slate-dark">{content.contact.lead}</p>
              </div>
              <button
                type="button"
                onClick={() => setShowBuilder((prev) => !prev)}
                className="inline-flex min-h-[46px] items-center justify-center rounded-[14px] border border-cloud bg-white px-5 text-[0.9rem] font-bold text-ink transition-colors hover:border-black self-start"
              >
                {showBuilder ? 'Hide scope builder' : 'Open scope builder'}
              </button>
            </div>

            {showBuilder ? (
              <div className="mt-8">
                <ScopeBuilder
                  defaultService={form.service as ServiceId}
                  navigateOnApply={false}
                  onApply={handleApplyScope}
                />
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="bg-white text-ink">
        <div className="editorial-container py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Office Info */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 flex flex-col gap-6"
            >
              <div className="overflow-hidden rounded-[20px] border border-cloud bg-[#F5F7FA]">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0F1114]">
                  <img
                    src={SITE_IMAGES.khobarHq.src}
                    alt={SITE_IMAGES.khobarHq.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F1114]/30 via-transparent to-transparent"
                  />
                </div>
                <div className="p-7 sm:p-8">
                  <h2 className="type-h3 mb-6 text-ink">{content.contact.officeHeading}</h2>
                <div className="flex flex-col gap-6 text-[0.95rem] text-slate-dark">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-cloud bg-white text-blue-aa">
                      <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[13px] font-medium text-slate-subtle mb-0.5">
                        {content.contact.phoneLabel}
                      </p>
                      <a
                        href={content.meta.phoneHref}
                        className="inline-flex min-h-[28px] items-center font-medium text-ink hover:text-blue-aa tabular-nums"
                      >
                        {content.meta.phoneDisplay} ({content.meta.extension})
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-cloud bg-white text-blue-aa">
                      <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[13px] font-medium text-slate-subtle mb-0.5">
                        {content.contact.emailLabel}
                      </p>
                      <a
                        href={`mailto:${content.meta.email}`}
                        className="inline-flex min-h-[28px] items-center font-medium text-blue-aa underline underline-offset-4 hover:text-ink"
                      >
                        {content.meta.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-cloud bg-white text-blue-aa">
                      <MapPin className="h-[18px] w-[18px]" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[13px] font-medium text-slate-subtle mb-0.5">
                        {content.contact.addressLabel}
                      </p>
                      <p className="text-ink leading-relaxed">
                        {content.meta.address}
                        <br />
                        {content.meta.cityCountry}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 border-t border-cloud pt-6">
                  <ActionLink href={content.meta.profilePdfUrl} variant="secondary-light" download>
                    {content.nav.downloadProfile}
                  </ActionLink>
                </div>
                </div>
              </div>
            </motion.div>

            {/* Validated Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.42, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="rounded-[20px] border border-cloud bg-white p-7 sm:p-8">
                {submittedNote ? (
                  <div
                    role="status"
                    className="mb-6 rounded-[14px] border border-blue-aa/25 bg-[#F2F6FF] p-6"
                  >
                    <div className="flex items-center gap-3 text-blue-aa">
                      <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <h2 className="type-h3 text-ink">{content.contact.form.successTitle}</h2>
                    </div>
                    <p className="mt-2.5 text-[0.95rem] text-slate-dark">{submittedNote}</p>
                  </div>
                ) : null}

                <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
                  {/* Honeypot anti-spam trap */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Leave blank</label>
                    <input
                      id="contact-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={(e) => setForm((prev) => ({ ...prev, website: e.target.value }))}
                    />
                  </div>

                  {errorMsg ? (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-[12px] border border-red-200 bg-red-50 px-4 py-3.5 text-[0.9rem] text-red-900"
                    >
                      <AlertCircle className="h-5 w-5 shrink-0 mt-0.5 text-red-600" aria-hidden="true" />
                      <span>{errorMsg}</span>
                    </div>
                  ) : null}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-name" className="mb-1.5 block text-[0.875rem] font-medium text-ink">
                        {content.contact.form.name} *
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                        className={fieldClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="c-company" className="mb-1.5 block text-[0.875rem] font-medium text-ink">
                        {content.contact.form.company}
                      </label>
                      <input
                        id="c-company"
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm((prev) => ({ ...prev, company: e.target.value }))}
                        className={fieldClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-email" className="mb-1.5 block text-[0.875rem] font-medium text-ink">
                        {content.contact.form.email} *
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                        className={fieldClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="c-phone" className="mb-1.5 block text-[0.875rem] font-medium text-ink">
                        {content.contact.form.phone}
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                        className={fieldClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-service" className="mb-1.5 block text-[0.875rem] font-medium text-ink">
                      {content.contact.form.service}
                    </label>
                    <select
                      id="c-service"
                      value={form.service}
                      onChange={(e) => setForm((prev) => ({ ...prev, service: e.target.value }))}
                      className={fieldClass}
                    >
                      <option value="connect">Connect — Digital Connectivity Infrastructure</option>
                      <option value="compute">Compute — Mission-Critical Data Center Infrastructure</option>
                      <option value="secure">Secure — Physical Security Infrastructure</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="c-message" className="mb-1.5 block text-[0.875rem] font-medium text-ink">
                      {content.contact.form.message} *
                    </label>
                    <textarea
                      id="c-message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                      placeholder="Share your scope, site city, and target schedule."
                      className="w-full rounded-[12px] border border-cloud bg-white p-4 text-[0.95rem] text-ink placeholder:text-slate-subtle transition-colors focus:border-blue-aa focus:outline-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex min-h-[48px] items-center justify-center rounded-[14px] bg-signal-gradient bg-signal-gradient-hover px-7 text-[0.9375rem] font-bold text-white shadow-[0_12px_26px_-12px_rgba(139,81,252,0.65)] transition-[transform,box-shadow] duration-200 hover:shadow-[0_16px_30px_-12px_rgba(139,81,252,0.78)] active:scale-[0.99] disabled:opacity-60"
                    >
                      {submitting ? content.contact.form.submitting : content.contact.form.submit}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
