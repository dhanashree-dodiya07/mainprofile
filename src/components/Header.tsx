import { useEffect, useState } from 'react';
import { FileDown, Send } from 'lucide-react';
import { person } from '../data/content';
import Logo from './Logo';

export const NAV = [
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];


export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the nav item of the section in view.
  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'border-b border-blush-200/70 bg-cream/80 py-3 backdrop-blur-xl' : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="group flex shrink-0 items-center gap-2.5 sm:gap-3" aria-label={`${person.name} — back to top`}>
          <Logo />
          <span>
            <span className="flex items-center gap-1.5 text-base font-bold tracking-tight text-espresso sm:text-lg">
              {person.name}
              <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" aria-hidden="true" />
            </span>
            <span className="block text-[11px] font-medium leading-none text-ink-muted sm:text-xs">AI/ML & Full Stack Developer</span>
          </span>
        </a>

        <nav aria-label="Primary" className="glass-pill hidden items-center gap-1 rounded-full px-2.5 py-1.5 shadow-sm md:flex lg:px-3.5">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              aria-current={active === n.id ? 'true' : undefined}
              className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors lg:px-3.5 lg:text-sm ${
                active === n.id ? 'bg-blush-100 text-rose-600' : 'text-ink-soft hover:bg-blush-50 hover:text-rose-600'
              }`}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 md:flex lg:gap-3">
          <a
            href={person.resume}
            download="DhanashreeD_Resume.pdf"
            className="glass-pill inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-espresso shadow-sm transition-all hover:scale-105 hover:border-rose-500/50 hover:text-rose-600 active:scale-95 lg:px-4"
          >
            <FileDown size={15} aria-hidden="true" />
            Résumé
          </a>
          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-xl bg-gradient-to-r from-rose-600 to-coffee-500 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:scale-105 hover:shadow-rose-500/30 active:scale-95 lg:inline-flex"
          >
            <Send size={14} aria-hidden="true" />
            Hire Me
          </a>
        </div>

        <button
          type="button"
          className="relative -mr-2 flex h-10 w-10 items-center justify-center text-espresso transition-colors hover:text-rose-600 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true" className="relative block h-3 w-6">
            <span
              className={`absolute left-0 h-0.5 rounded-full bg-current transition-all duration-300 ease-out ${
                open ? 'top-1/2 w-6 -translate-y-1/2 rotate-45' : 'top-0 w-6'
              }`}
            />
            <span
              className={`absolute right-0 h-0.5 rounded-full bg-current transition-all duration-300 ease-out ${
                open ? 'top-1/2 w-6 -translate-y-1/2 -rotate-45' : 'top-[10px] w-4'
              }`}
            />
          </span>
        </button>
      </div>

      {open && (
        <div id="mobile-nav" className="mx-4 mt-3 md:hidden">
          <nav aria-label="Mobile" className="glass-card static-card rounded-2xl p-3 shadow-lg">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                onClick={() => setOpen(false)}
                className={`block rounded-xl px-4 py-3 text-sm font-medium ${active === n.id ? 'bg-blush-100 text-rose-600' : 'text-ink-soft hover:bg-blush-50'}`}
              >
                {n.label}
              </a>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-blush-200/70 pt-3">
              <a href={person.resume} download="DhanashreeD_Resume.pdf" className="btn-glass !px-3 !py-2.5 text-xs">
                <FileDown size={15} aria-hidden="true" /> Résumé
              </a>
              <a href="#contact" onClick={() => setOpen(false)} className="btn-primary !px-3 !py-2.5 text-xs">
                <Send size={14} aria-hidden="true" /> Hire Me
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
