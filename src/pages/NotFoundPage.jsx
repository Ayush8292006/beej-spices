import React from 'react';
import { Link } from 'react-router-dom';
import { SproutIcon } from '../components/BotanicalIcons';
import { usePageSeo } from '../utils/seo';

export function NotFoundPage() {
  usePageSeo({
    title: 'Page Not Found (404)',
    description: 'The requested page could not be found on Beej Spices.',
    path: '/404',
  });

  return (
    <main className="bg-ivory texture-paper min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="relative z-10 text-center max-w-md space-y-4">
        <div className="w-14 h-14 rounded-full bg-sage-soft text-forest flex items-center justify-center mx-auto">
          <SproutIcon className="w-7 h-7" />
        </div>
        <p className="eyebrow text-soil">404 • Page Not Found</p>
        <h1 className="heading-xl font-serif text-forest">
          This seed hasn&apos;t sprouted here.
        </h1>
        <p className="text-sm text-ink-muted">
          The page you&apos;re looking for may have moved. Explore our traceable spice shop or return home.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link to="/" className="tap-target px-6 py-3 rounded-full bg-forest text-ivory font-bold text-sm">
            Go Home
          </Link>
          <Link to="/shop" className="tap-target px-6 py-3 rounded-full border border-forest text-forest font-bold text-sm">
            Shop Spices
          </Link>
        </div>
      </div>
    </main>
  );
}
