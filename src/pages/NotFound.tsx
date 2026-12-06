import { ArrowLeft } from 'lucide-react';
import { usePageMeta } from '../lib/usePageMeta';

export default function NotFound() {
  usePageMeta('Page not found — Dhanashree Dodiya', 'This page does not exist.', '/404');
  return (
    <main id="main" className="flex min-h-[80vh] items-center justify-center px-4 pt-24 text-center">
      <div>
        <span className="eyebrow">Page not found</span>
        <h1 className="text-gradient text-8xl font-extrabold tracking-tight sm:text-9xl">404</h1>
        <p className="mx-auto mb-8 mt-4 max-w-md text-ink-muted">The page you’re looking for doesn’t exist or has moved.</p>
        <a href="/" className="btn-primary">
          <ArrowLeft size={16} aria-hidden="true" /> Back to home
        </a>
      </div>
    </main>
  );
}
