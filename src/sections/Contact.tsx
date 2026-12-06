import { useEffect, useState, type ReactNode } from 'react';
import { ArrowUpRight, Check, Copy, FileDown, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { cta, person } from '../data/content';
import Reveal from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';

function InfoCard({ icon, label, children, action }: { icon: ReactNode; label: string; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="glass-card flex h-full items-center gap-4 rounded-2xl p-4 sm:p-5">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blush-100 text-rose-500">{icon}</span>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold text-ink-faint">{label}</p>
        <div className="truncate text-sm font-semibold text-espresso sm:text-base">{children}</div>
      </div>
      {action}
    </div>
  );
}

const pillAction =
  'glass-pill inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-ink-soft transition hover:text-rose-600';

function OpenLink({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={pillAction} aria-label={label}>
      Open
      <ArrowUpRight size={14} aria-hidden="true" />
    </a>
  );
}

export default function Contact() {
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

        <div className="mx-auto max-w-4xl">
          <Reveal className="mb-6 flex justify-center">
            <div className="glass-pill inline-flex items-center gap-3 rounded-full px-5 py-2.5 text-sm font-medium text-ink-soft">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              {person.openTo}
            </div>
          </Reveal>

          <Reveal delay={80} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <InfoCard
              icon={<Mail size={20} aria-hidden="true" />}
              label="Email"
              action={
                <button
                  type="button"
                  onClick={copyEmail}
                  className={pillAction}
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

            <InfoCard
              icon={<Linkedin size={20} aria-hidden="true" />}
              label="LinkedIn"
              action={<OpenLink href={person.linkedin} label="Open LinkedIn profile" />}
            >
              <a href={person.linkedin} target="_blank" rel="noreferrer" className="hover:text-rose-600">
                {person.linkedinLabel}
              </a>
            </InfoCard>

            <InfoCard
              icon={<Github size={20} aria-hidden="true" />}
              label="GitHub"
              action={<OpenLink href={person.github} label="Open GitHub profile" />}
            >
              <a href={person.github} target="_blank" rel="noreferrer" className="hover:text-rose-600">
                {person.githubLabel}
              </a>
            </InfoCard>

            <InfoCard icon={<MapPin size={20} aria-hidden="true" />} label="Location">
              {person.location}
            </InfoCard>
          </Reveal>

          <Reveal delay={160} className="mt-8 flex flex-col items-center gap-4">
            <div className="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center">
              <a href={`mailto:${person.email}`} className="btn-primary">
                <Mail size={16} aria-hidden="true" />
                Email Me
              </a>
              <a href={person.linkedin} target="_blank" rel="noreferrer" className="btn-glass">
                <Linkedin size={16} aria-hidden="true" />
                Connect on LinkedIn
              </a>
              <a href={person.resume} download="Dhanashree_Resume.pdf" className="btn-glass">
                <FileDown size={16} aria-hidden="true" />
                Résumé
              </a>
            </div>
            <p className="text-sm text-ink-muted">{person.responseNote}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
