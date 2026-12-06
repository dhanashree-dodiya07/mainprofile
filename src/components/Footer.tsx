import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { person } from '../data/content';
import { NAV } from './Header';
import Logo from './Logo';

export const SOCIALS = [
  { label: 'GitHub', href: person.github, Icon: Github },
  { label: 'LinkedIn', href: person.linkedin, Icon: Linkedin },
  { label: 'Email', href: `mailto:${person.email}`, Icon: Mail },
];

export function SocialLinks({ size = 18 }: { size?: number }) {
  return (
    <>
      {SOCIALS.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
          aria-label={label}
          className="glass-pill rounded-xl p-2.5 text-ink-soft shadow-sm transition-all hover:scale-110 hover:text-rose-600 active:scale-95"
        >
          <Icon size={size} aria-hidden="true" />
        </a>
      ))}
    </>
  );
}

export default function Footer() {
  return (
    <footer className="relative border-t border-blush-200/70 bg-white/40">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <Logo />
            <div>
              <p className="text-lg font-bold tracking-tight text-espresso">{person.name}</p>
              <p className="text-sm text-ink-muted">AI/ML & Full Stack Developer · Rajkot, India</p>
            </div>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-ink-soft">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="transition-colors hover:text-rose-600">
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <SocialLinks />
          </div>
        </div>

        <div className="mt-10 flex flex-col-reverse items-start justify-between gap-4 border-t border-blush-200/70 pt-6 text-sm text-ink-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {person.name}. All rights reserved.</p>
          <a href="#top" className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-rose-600">
            Back to top <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
