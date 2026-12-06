import { useId, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AtSign, Check, Copy, ExternalLink, Mail, Send, User } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

function validateField(name, value) {
  const trimmed = value.trim();
  if (name === 'fullName') {
    if (!trimmed) return 'Please enter your full name.';
    if (trimmed.length < 2) return 'Name must be at least 2 characters.';
  }
  if (name === 'email') {
    if (!trimmed) return 'Please enter your email address.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Please enter a valid email address (for example, name@example.com).';
    }
  }
  if (name === 'subject') {
    if (!trimmed) return 'Please enter a subject for your message.';
    if (trimmed.length < 3) return 'Subject must be at least 3 characters.';
  }
  if (name === 'message') {
    if (!trimmed) return 'Please enter your message.';
    if (trimmed.length < 10) return 'Message should be at least 10 characters.';
  }
  return '';
}

export default function ContactSection() {
  const { contact } = portfolioData;
  const prefersReducedMotion = useReducedMotion();
  const formId = useId();

  const [values, setValues] = useState(INITIAL_VALUES);
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [mailtoHref, setMailtoHref] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const fieldRefs = {
    fullName: useRef(null),
    email: useRef(null),
    subject: useRef(null),
    message: useRef(null),
  };

  // Only show social links that have an actual URL provided
  const validSocialLinks = (contact.socialLinks || []).filter(
    (item) => item && typeof item.url === 'string' && item.url.trim() !== ''
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    // Clear existing error as soon as the user fixes the field
    if (errors[name]) {
      const nextErr = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: nextErr }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (value.trim() !== '' || touched[name]) {
      setTouched((prev) => ({ ...prev, [name]: true }));
      const err = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: err }));
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Clipboard API unavailable; fallback ignored cleanly
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const nextErrors = {
      fullName: validateField('fullName', values.fullName),
      email: validateField('email', values.email),
      subject: validateField('subject', values.subject),
      message: validateField('message', values.message),
    };

    setTouched({ fullName: true, email: true, subject: true, message: true });
    setErrors(nextErrors);

    const firstInvalidKey = ['fullName', 'email', 'subject', 'message'].find(
      (key) => nextErrors[key]
    );

    if (firstInvalidKey) {
      setStatusMessage('Please review the highlighted fields before sending.');
      setMailtoHref('');
      fieldRefs[firstInvalidKey]?.current?.focus();
      return;
    }

    const encodedSubject = encodeURIComponent(values.subject.trim());
    const encodedBody = encodeURIComponent(
      `Name: ${values.fullName.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
    );
    const constructedMailto = `mailto:${contact.email}?subject=${encodedSubject}&body=${encodedBody}`;

    setMailtoHref(constructedMailto);
    setStatusMessage(
      `Your email draft is ready. Opening your email app for ${contact.email} — no backend server is used on this static site.`
    );

    window.location.href = constructedMailto;
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-2xl"
        >
          <p className="font-mono-tech mb-3 inline-flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-[#21D4E5] uppercase">
            <span className="h-px w-8 bg-[#21D4E5]/60" aria-hidden="true" />
            <span>Contact</span>
          </p>
          <h2
            id="contact-heading"
            className="font-display text-3xl font-bold tracking-tight text-[#EAF8FF] sm:text-5xl"
          >
            {contact.sectionTitle}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#8CA8B9] sm:text-lg">
            {contact.description}
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Contact Info */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="space-y-5 lg:col-span-5"
          >
            <div className="ocean-glass ocean-glass-hover rounded-3xl p-6 sm:p-8">
              <h3 className="font-mono-tech mb-6 text-xs font-semibold tracking-[0.2em] text-[#21D4E5] uppercase">
                Direct Channels
              </h3>

              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#21D4E5]/25 bg-[#0878C9]/15 text-[#21D4E5]">
                    <User className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#8CA8B9]">Name</p>
                    <p className="font-display text-base font-semibold text-[#EAF8FF]">
                      {contact.name}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#21D4E5]/25 bg-[#0878C9]/15 text-[#21D4E5]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-[#8CA8B9]">Email</p>
                    <a
                      href={`mailto:${contact.email}`}
                      className="block truncate font-medium text-[#EAF8FF] transition-colors hover:text-[#21D4E5]"
                    >
                      {contact.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="mt-2 inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#21D4E5]/25 bg-[#020B16]/60 px-3 py-1 text-xs font-medium text-[#8CA8B9] transition-colors hover:border-[#21D4E5]/60 hover:text-[#21D4E5]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#36E0C2]" aria-hidden="true" />
                          <span className="text-[#36E0C2]">Copied email</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy email address</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {contact.socialHandle && (
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#36E0C2]/25 bg-[#36E0C2]/10 text-[#36E0C2]">
                      <AtSign className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#8CA8B9]">Social Handle</p>
                      <p className="font-mono-tech text-base font-medium text-[#EAF8FF]">
                        {contact.socialHandle}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Render social profile links ONLY when actual URLs are provided in portfolioData.js */}
              {validSocialLinks.length > 0 && (
                <div className="mt-7 border-t border-[#21D4E5]/15 pt-6">
                  <p className="font-mono-tech mb-3 text-xs tracking-wider text-[#8CA8B9] uppercase">
                    Profiles
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {validSocialLinks.map((social) => (
                      <a
                        key={social.id || social.url}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#21D4E5]/30 bg-[#0878C9]/15 px-4 py-2 text-xs font-semibold text-[#EAF8FF] transition-colors hover:border-[#21D4E5] hover:text-[#21D4E5]"
                      >
                        <span>{social.platform}</span>
                        {social.handle && (
                          <span className="text-[#8CA8B9]">{social.handle}</span>
                        )}
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right Column: Contact Form with Email Mailto Fallback */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="ocean-glass rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate aria-labelledby="contact-heading" className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                {/* Full Name */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor={`${formId}-name`}
                    className="text-sm font-medium text-[#EAF8FF]"
                  >
                    Full Name <span aria-hidden="true" className="text-[#21D4E5]">*</span>
                  </label>
                  <input
                    ref={fieldRefs.fullName}
                    id={`${formId}-name`}
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    enterKeyHint="next"
                    value={values.fullName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.fullName ? 'true' : undefined}
                    aria-describedby={errors.fullName ? `${formId}-name-error` : undefined}
                    placeholder="Your name"
                    className={`ocean-input w-full rounded-xl border bg-[#020B16]/75 px-4 py-3 text-[#EAF8FF] placeholder:text-[#8CA8B9]/60 transition-colors ${
                      errors.fullName
                        ? 'border-rose-400/80'
                        : 'border-[#21D4E5]/25 focus:border-[#21D4E5]'
                    }`}
                  />
                  {errors.fullName && (
                    <p
                      id={`${formId}-name-error`}
                      className="text-xs font-medium text-rose-300"
                    >
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor={`${formId}-email`}
                    className="text-sm font-medium text-[#EAF8FF]"
                  >
                    Email Address <span aria-hidden="true" className="text-[#21D4E5]">*</span>
                  </label>
                  <input
                    ref={fieldRefs.email}
                    id={`${formId}-email`}
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={errors.email ? 'true' : undefined}
                    aria-describedby={errors.email ? `${formId}-email-error` : undefined}
                    placeholder="you@example.com"
                    className={`ocean-input w-full rounded-xl border bg-[#020B16]/75 px-4 py-3 text-[#EAF8FF] placeholder:text-[#8CA8B9]/60 transition-colors ${
                      errors.email
                        ? 'border-rose-400/80'
                        : 'border-[#21D4E5]/25 focus:border-[#21D4E5]'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id={`${formId}-email-error`}
                      className="text-xs font-medium text-rose-300"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor={`${formId}-subject`}
                  className="text-sm font-medium text-[#EAF8FF]"
                >
                  Subject <span aria-hidden="true" className="text-[#21D4E5]">*</span>
                </label>
                <input
                  ref={fieldRefs.subject}
                  id={`${formId}-subject`}
                  name="subject"
                  type="text"
                  required
                  enterKeyHint="next"
                  value={values.subject}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={errors.subject ? 'true' : undefined}
                  aria-describedby={errors.subject ? `${formId}-subject-error` : undefined}
                  placeholder="Project inquiry or collaboration"
                  className={`ocean-input w-full rounded-xl border bg-[#020B16]/75 px-4 py-3 text-[#EAF8FF] placeholder:text-[#8CA8B9]/60 transition-colors ${
                    errors.subject
                      ? 'border-rose-400/80'
                      : 'border-[#21D4E5]/25 focus:border-[#21D4E5]'
                  }`}
                />
                {errors.subject && (
                  <p
                    id={`${formId}-subject-error`}
                    className="text-xs font-medium text-rose-300"
                  >
                    {errors.subject}
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor={`${formId}-message`}
                  className="text-sm font-medium text-[#EAF8FF]"
                >
                  Message <span aria-hidden="true" className="text-[#21D4E5]">*</span>
                </label>
                <textarea
                  ref={fieldRefs.message}
                  id={`${formId}-message`}
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={errors.message ? 'true' : undefined}
                  aria-describedby={errors.message ? `${formId}-message-error` : undefined}
                  placeholder="Tell me about your idea, timeline, or creative goal..."
                  className={`ocean-input w-full resize-y rounded-xl border bg-[#020B16]/75 px-4 py-3 text-[#EAF8FF] placeholder:text-[#8CA8B9]/60 transition-colors ${
                    errors.message
                      ? 'border-rose-400/80'
                      : 'border-[#21D4E5]/25 focus:border-[#21D4E5]'
                  }`}
                />
                {errors.message && (
                  <p
                    id={`${formId}-message-error`}
                    className="text-xs font-medium text-rose-300"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Feedback & Mailto Fallback Banner */}
              {statusMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-2xl border p-4 text-sm ${
                    mailtoHref
                      ? 'border-[#36E0C2]/40 bg-[#36E0C2]/10 text-[#EAF8FF]'
                      : 'border-rose-400/40 bg-rose-500/10 text-rose-200'
                  }`}
                >
                  <p>{statusMessage}</p>
                  {mailtoHref && (
                    <a
                      href={mailtoHref}
                      className="mt-2.5 inline-flex items-center gap-1.5 font-semibold text-[#36E0C2] underline underline-offset-4 hover:text-[#21D4E5]"
                    >
                      <span>Open email client manually</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-xs text-[#8CA8B9]">
                  Submits via your default email app (<span className="text-[#21D4E5]">mailto</span>).
                </p>
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-[#21D4E5]/60 bg-gradient-to-r from-[#0878C9] to-[#21D4E5] px-7 py-3 text-sm font-semibold text-[#020B16] shadow-[0_0_24px_rgba(33,212,229,0.3)] transition-all hover:scale-[1.02] hover:shadow-[0_0_32px_rgba(54,224,194,0.45)]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
