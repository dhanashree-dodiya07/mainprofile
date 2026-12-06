import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { Check, Copy, FileDown, Mail, MapPin, Send } from 'lucide-react';
import { cta, person } from '../data/content';
import Reveal from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';
import { SocialLinks } from '../components/Footer';

type Status = 'idle' | 'sending' | 'success' | 'error';

function validateEmail(email: string): string | null {
  if (!email) return 'Email is required';
  if (!email.includes('@')) return 'Email must contain @ symbol';
  if (email.includes(' ')) return 'Email cannot contain spaces';
  const parts = email.split('@');
  if (parts.length !== 2) return 'Email must have exactly one @ symbol';
  const [local, domain] = parts;
  if (!local) return 'Email must have text before @';
  if (!domain) return 'Email must have domain after @';
  if (!domain.includes('.')) return 'Email must have a domain extension (e.g., .com)';
  if ((domain.split('.').pop() ?? '').length < 2) return 'Domain extension must be at least 2 characters (e.g., .com, .org)';
  if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) return 'Please enter a valid email address';
  return null;
}

function InfoCard({ icon, label, children, action }: { icon: ReactNode; label: string; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="glass-card flex items-center gap-4 rounded-2xl p-4 sm:p-5">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blush-100 text-rose-500">{icon}</span>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold text-ink-faint">{label}</p>
        <div className="truncate text-sm font-semibold text-espresso sm:text-base">{children}</div>
      </div>
      {action}
    </div>
  );
}

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [emailError, setEmailError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${person.email}`;
    }
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg('');
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get('email') ?? '').trim();
    const invalid = validateEmail(email);
    if (invalid) {
      setEmailError(invalid);
      form.querySelector<HTMLInputElement>('input[name="email"]')?.focus();
      return;
    }
    setEmailError('');
    setStatus('sending');
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${person.email}`, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      const json = await res.json();
      if (json.success === true || json.success === 'true') {
        form.reset();
        setStatus('success');
      } else {
        throw new Error(json.message || 'Something went wrong');
      }
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-20 sm:py-24">
      <div className="pointer-events-none absolute bottom-10 left-1/3 -z-10 h-[450px] w-[450px] rounded-full bg-gradient-to-tr from-rose-400/15 via-blush-300/20 to-coffee-300/15 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="contact-title"
          eyebrow="Start a conversation"
          title={
            <>
              Let’s build something <span className="text-gradient">together</span>
            </>
          }
          intro={cta.contactIntro}
        />

        <div className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="flex flex-col gap-4 lg:col-span-5">
            <div className="glass-card static-card flex items-center gap-3 rounded-2xl px-5 py-4 text-sm font-medium text-ink-soft">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              {person.openTo}
            </div>

            <InfoCard
              icon={<Mail size={20} aria-hidden="true" />}
              label="Email"
              action={
                <button
                  type="button"
                  onClick={copyEmail}
                  className="glass-pill inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-ink-soft transition hover:text-rose-600"
                  aria-label={copied ? 'Email copied' : 'Copy email address'}
                >
                  {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              }
            >
              <a href={`mailto:${person.email}`} className="hover:text-rose-600">
                {person.email}
              </a>
            </InfoCard>

            <InfoCard icon={<MapPin size={20} aria-hidden="true" />} label="Location">
              {person.location}
            </InfoCard>

            <InfoCard
              icon={<FileDown size={20} aria-hidden="true" />}
              label="Résumé"
              action={
                <a href={person.resume} download="Dhanashree_Resume.pdf" className="glass-pill shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold text-ink-soft transition hover:text-rose-600">
                  Download
                </a>
              }
            >
              Dhanashree_Resume.pdf
            </InfoCard>

            <div className="mt-2 flex items-center gap-3">
              <span className="text-xs font-semibold text-ink-faint">Find me on</span>
              <SocialLinks />
            </div>
            <p className="text-sm text-ink-muted">{person.responseNote}</p>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-7">
            <div className="glass-card static-card rounded-3xl p-6 sm:p-8">
              {status === 'success' ? (
                <div role="status" className="py-10 text-center">
                  <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 ring-1 ring-emerald-500/20">
                    <Check size={26} aria-hidden="true" />
                  </span>
                  <h3 className="mb-2 text-2xl font-bold text-espresso">Message sent!</h3>
                  <p className="mb-6 text-ink-muted">Thanks for reaching out. I’ll get back to you within 24 hours.</p>
                  <button type="button" className="btn-glass" onClick={() => setStatus('idle')}>
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit}>
                  <h3 className="mb-6 flex items-center gap-2 text-xl font-bold text-espresso">
                    <Send size={18} className="text-rose-500" aria-hidden="true" />
                    Send a Message
                  </h3>
                  <input type="hidden" name="_subject" value="New Portfolio Contact!" />
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="hidden" name="_template" value="table" />
                  <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-sm font-medium text-ink-soft">
                        Your Name <span className="text-rose-600">*</span>
                      </span>
                      <input name="name" required autoComplete="name" placeholder="Your name" className="field-input" />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-sm font-medium text-ink-soft">
                        Your Email <span className="text-rose-600">*</span>
                      </span>
                      <input
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@example.com"
                        aria-invalid={!!emailError}
                        aria-describedby={emailError ? 'email-error' : undefined}
                        onChange={() => emailError && setEmailError('')}
                        onBlur={(e) => {
                          const v = e.currentTarget.value.trim();
                          if (v) setEmailError(validateEmail(v) ?? '');
                        }}
                        className={`field-input ${emailError ? '!border-red-400' : ''}`}
                      />
                      {emailError && (
                        <span id="email-error" role="alert" className="mt-1.5 block text-xs font-medium text-red-600">
                          {emailError}
                        </span>
                      )}
                    </label>
                  </div>

                  <label className="mt-4 block">
                    <span className="mb-1.5 block text-sm font-medium text-ink-soft">Subject</span>
                    <input name="subject" placeholder="What’s this about?" className="field-input" />
                  </label>

                  <label className="mt-4 block">
                    <span className="mb-1.5 block text-sm font-medium text-ink-soft">
                      Your Message <span className="text-rose-600">*</span>
                    </span>
                    <textarea name="message" required rows={5} placeholder="Tell me about your project, role, or just say hello…" className="field-input resize-y" />
                  </label>

                  <button type="submit" disabled={status === 'sending'} className="btn-primary mt-6 w-full disabled:pointer-events-none disabled:opacity-60">
                    {status === 'sending' ? 'Sending…' : 'Send Message'}
                    <Send size={15} aria-hidden="true" />
                  </button>
                  {status === 'error' && (
                    <p role="alert" className="mt-3 text-sm font-medium text-red-600">
                      {errorMsg}
                    </p>
                  )}
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
