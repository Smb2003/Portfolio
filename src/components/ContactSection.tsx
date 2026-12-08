import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  buildMailtoHref,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/portfolioFilters';

interface ContactSectionProps {
  onOpenResume: () => void;
}

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection({ onOpenResume }: ContactSectionProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<ContactFormValues | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2500);
    } catch {
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2500);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateContactForm(values);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmittedRecord({
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim() || 'Engineering Opportunity / Project Inquiry',
      message: values.message.trim(),
    });
    setValues(INITIAL_VALUES);
  };

  const updateField = (field: keyof ContactFormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-zinc-200 bg-[#FAFAFA] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs tabular-nums text-zinc-500">05 · Get in Touch</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl text-balance">
              Let&apos;s Discuss Your Next Engineering Team or Project
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-zinc-600">
              Available for full-stack software engineering roles, React and Next.js frontend
              architecture, and collaborative product delivery from {PROFILE.location}.
            </p>

            <dl className="mt-8 divide-y divide-zinc-200 border-y border-zinc-200 text-sm">
              <div className="flex items-center justify-between gap-4 py-4">
                <div className="min-w-0">
                  <dt className="text-xs text-zinc-500">Email</dt>
                  <dd className="mt-0.5 font-medium text-zinc-950 break-all">{PROFILE.email}</dd>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-800 whitespace-nowrap transition-colors hover:border-zinc-300 hover:bg-zinc-50"
                >
                  {emailCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 py-4">
                <div>
                  <dt className="text-xs text-zinc-500">Phone</dt>
                  <dd className="mt-0.5 font-mono text-sm tabular-nums text-zinc-950">
                    <a href={PROFILE.phoneHref} className="hover:text-[#2563EB] transition-colors">
                      {PROFILE.phone}
                    </a>
                  </dd>
                </div>
                <span className="text-xs text-zinc-500">{PROFILE.location}</span>
              </div>

              <div className="flex flex-wrap items-center gap-6 py-4">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center gap-1 font-medium text-zinc-800 transition-colors hover:text-[#2563EB]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center gap-1 font-medium text-zinc-800 transition-colors hover:text-[#2563EB]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex min-h-10 items-center gap-1.5 font-medium text-[#2563EB] transition-colors hover:text-[#1D4ED8]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>ATS Resume PDF</span>
                </button>
              </div>
            </dl>
          </div>

          {/* Right Column: Validated Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8">
              {submittedRecord ? (
                <div role="status" aria-live="polite" className="space-y-5">
                  <div className="border-b border-zinc-200 pb-4">
                    <p className="font-mono text-xs font-medium text-[#2563EB]">
                      Inquiry Prepared
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-zinc-950">
                      Thank you, {submittedRecord.name}.
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                      Your message summary has been recorded below. Launch your email client to
                      deliver it directly to {PROFILE.email}, or compose another note.
                    </p>
                  </div>

                  <dl className="space-y-3 text-sm">
                    <div>
                      <dt className="text-xs text-zinc-500">From</dt>
                      <dd className="mt-0.5 font-medium text-zinc-900">
                        {submittedRecord.name} ({submittedRecord.email})
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-zinc-500">Subject</dt>
                      <dd className="mt-0.5 font-medium text-zinc-900">
                        {submittedRecord.subject}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-zinc-500">Message</dt>
                      <dd className="mt-0.5 whitespace-pre-wrap text-zinc-700">
                        {submittedRecord.message}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={buildMailtoHref(PROFILE.email, submittedRecord)}
                      className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1D4ED8]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="inline-flex h-11 items-center justify-center rounded-lg border border-zinc-200 bg-white px-4 text-sm font-medium text-zinc-800 whitespace-nowrap shrink-0 transition-colors hover:bg-zinc-50"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-zinc-950">
                      Send a Direct Message
                    </h3>
                    <p className="mt-1 text-sm text-zinc-500">
                      Share role details, project scope, or collaboration ideas.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-zinc-700"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={values.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="Amina Tariq"
                        className={`mt-1.5 h-11 w-full rounded-lg border bg-[#FAFAFA] px-3.5 text-sm text-zinc-950 placeholder:text-zinc-400 transition-colors focus:bg-white focus:outline-none ${
                          errors.name
                            ? 'border-red-500 focus:border-red-600'
                            : 'border-zinc-200 focus:border-[#2563EB]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-red-600"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-zinc-700"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={values.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="amina@company.com"
                        className={`mt-1.5 h-11 w-full rounded-lg border bg-[#FAFAFA] px-3.5 text-sm text-zinc-950 placeholder:text-zinc-400 transition-colors focus:bg-white focus:outline-none ${
                          errors.email
                            ? 'border-red-500 focus:border-red-600'
                            : 'border-zinc-200 focus:border-[#2563EB]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-red-600"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium text-zinc-700"
                    >
                      Subject <span className="text-zinc-400">(Optional)</span>
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={values.subject}
                      onChange={(e) => updateField('subject', e.target.value)}
                      placeholder="Full Stack Developer Role / Frontend Architecture"
                      className="mt-1.5 h-11 w-full rounded-lg border border-zinc-200 bg-[#FAFAFA] px-3.5 text-sm text-zinc-950 placeholder:text-zinc-400 transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-zinc-700"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={values.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="Tell me about the role, team, or project you have in mind..."
                      className={`mt-1.5 w-full rounded-lg border bg-[#FAFAFA] p-3.5 text-sm text-zinc-950 placeholder:text-zinc-400 transition-colors focus:bg-white focus:outline-none ${
                        errors.message
                          ? 'border-red-500 focus:border-red-600'
                          : 'border-zinc-200 focus:border-[#2563EB]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-red-600"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-zinc-500">
                      Or email directly at{' '}
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="font-medium text-zinc-800 underline decoration-zinc-300 underline-offset-4 hover:text-[#2563EB]"
                      >
                        {PROFILE.email}
                      </a>
                    </p>
                    <button
                      type="submit"
                      className="inline-flex h-11 items-center justify-center rounded-lg bg-[#2563EB] px-6 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8]"
                    >
                      Send Inquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
