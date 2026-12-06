import { ArrowRight, Download, Layers, MapPin, MessageCircle, Sparkles } from 'lucide-react';
import { person } from '../data/content';
import ParticleField from '../components/ParticleField';
import Reveal from '../components/Reveal';
import Tilt from '../components/Tilt';
import { SocialLinks } from '../components/Footer';
import avif480 from '../assets/portrait/portrait-480.avif';
import avif760 from '../assets/portrait/portrait-760.avif';
import avif1080 from '../assets/portrait/portrait-1080.avif';
import webp480 from '../assets/portrait/portrait-480.webp';
import webp760 from '../assets/portrait/portrait-760.webp';
import webp1080 from '../assets/portrait/portrait-1080.webp';
import jpg760 from '../assets/portrait/portrait-760.jpg';

const sizes = '(max-width: 1023px) min(28rem, 90vw), 30vw';

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-36 lg:pb-28 lg:pt-40">
      <ParticleField className="absolute inset-0 z-0 opacity-80" />
      <div className="pointer-events-none absolute left-1/2 top-1/4 -z-10 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 animate-pulse-slow rounded-full bg-gradient-to-tr from-rose-400/25 via-blush-300/30 to-coffee-300/25 blur-[100px] sm:h-[580px] sm:w-[580px] sm:blur-[140px]" />
      <div className="pointer-events-none absolute right-4 top-1/3 -z-10 h-[250px] w-[250px] rounded-full bg-coffee-300/20 blur-[80px] sm:right-10 sm:h-[380px] sm:w-[380px] sm:blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col items-start text-left lg:col-span-7">
            <Reveal>
              <span className="eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                {person.availability}
              </span>
            </Reveal>

            <Reveal delay={60}>
              <h1 id="hero-title" className="mb-4 text-4xl font-extrabold leading-[1.12] tracking-tight text-espresso sm:mb-6 sm:text-5xl lg:text-6xl">
                Hello, I’m <span className="text-gradient">{person.name}</span>
              </h1>
            </Reveal>

            <Reveal delay={120}>
              <p className="mb-4 text-lg font-semibold text-ink-soft sm:text-xl">AI/ML Enthusiast &amp; Full Stack Developer</p>
              <p className="mb-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:mb-8 sm:text-lg">
                Motivated, detail-oriented developer building machine learning projects with{' '}
                <strong className="font-semibold text-espresso">Python</strong> and <strong className="font-semibold text-espresso">Scikit-learn</strong> — and
                responsive, user-friendly web applications with <strong className="font-semibold text-espresso">React.js</strong>,{' '}
                <strong className="font-semibold text-espresso">Next.js</strong> and <strong className="font-semibold text-espresso">Node.js</strong>.
              </p>
            </Reveal>

            <Reveal delay={180} className="mb-6 flex flex-wrap items-center gap-3 text-xs text-ink-muted sm:mb-8 sm:text-sm">
              <span className="glass-pill inline-flex items-center gap-1.5 rounded-lg px-3 py-1">
                <MapPin size={14} aria-hidden="true" className="text-rose-500" />
                {person.location}
              </span>
              <span className="glass-pill inline-flex items-center gap-1.5 rounded-lg px-3 py-1">
                <Layers size={14} aria-hidden="true" className="text-rose-500" />
                Python · Scikit-learn · React · Node.js
              </span>
            </Reveal>

            <Reveal delay={240} className="mb-8 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center">
              <a href="#projects" className="btn-primary group">
                Explore Projects
                <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
              </a>
              <a href={person.resume} download="Dhanashree_Resume.pdf" className="btn-glass">
                <Download size={16} aria-hidden="true" />
                Download Résumé
              </a>
              <a href="#contact" className="btn-glass !text-rose-600">
                <MessageCircle size={16} aria-hidden="true" />
                Say Hello
              </a>
            </Reveal>

            <Reveal delay={300} className="flex items-center gap-3">
              <span className="text-xs font-semibold text-ink-faint">Connect</span>
              <SocialLinks />
            </Reveal>
          </div>

          <Reveal delay={150} className="flex w-full justify-center lg:col-span-5 lg:justify-end">
            <Tilt className="group w-full max-w-[320px] rounded-3xl sm:max-w-sm md:max-w-md">
              <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-rose-500 via-blush-300 to-coffee-400 opacity-40 blur-md transition duration-700 group-hover:opacity-80" />
              <div className="glass-card static-card relative overflow-hidden rounded-3xl p-3 shadow-2xl">
                <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-2xl bg-gradient-to-b from-blush-100 via-blush-50 to-blush-200">
                  <picture>
                    <source type="image/avif" srcSet={`${avif480} 480w, ${avif760} 760w, ${avif1080} 1080w`} sizes={sizes} />
                    <source type="image/webp" srcSet={`${webp480} 480w, ${webp760} 760w, ${webp1080} 1080w`} sizes={sizes} />
                    <img
                      src={jpg760}
                      alt={`${person.name}, smiling, in a navy blazer in front of palm leaves`}
                      width={1080}
                      height={1440}
                      className="h-full w-full object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-105"
                    />
                  </picture>
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/40 via-transparent to-transparent" />
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl bg-white/85 px-4 py-3 backdrop-blur-md">
                    <div>
                      <p className="text-sm font-bold text-espresso">{person.name}</p>
                      <p className="text-xs text-ink-muted">AI/ML · Full Stack</p>
                    </div>
                    <Sparkles size={18} className="text-rose-500" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </Tilt>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
