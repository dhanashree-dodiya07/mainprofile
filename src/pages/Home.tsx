import { usePageMeta } from '../lib/usePageMeta';
import Hero from '../sections/Hero';
import Stats from '../sections/Stats';
import About from '../sections/About';
import Education from '../sections/Education';
import Skills from '../sections/Skills';
import Projects from '../sections/Projects';
import Contact from '../sections/Contact';

export default function Home() {
  usePageMeta(
    'Dhanashree Dodiya — AI/ML & Full Stack Developer',
    'Portfolio of Dhanashree Dodiya — AI/ML enthusiast and Full Stack Developer building machine learning projects and responsive, user-friendly web applications with Python, Scikit-learn, React, Next.js, Node.js and MongoDB.',
    '/',
  );

  return (
    <main id="main">
      <Hero />
      <Stats />
      <About />
      <Education />
      <Skills />
      <Projects />
      <Contact />
    </main>
  );
}
