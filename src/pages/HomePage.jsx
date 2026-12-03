import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { HeroSection } from '../components/sections/HeroSection';
import { MarqueeBand, PromiseSection } from '../components/sections/MarqueeAndPromise';
import { SpiceRackSection } from '../components/sections/SpiceRackSection';
import { FarmToKitchenSection } from '../components/sections/FarmToKitchenSection';
import {
  EmpoweringFarmersSection,
  KotaFacilitySection,
} from '../components/sections/FarmersAndKotaSection';
import {
  WhereToBuySection,
  ForBusinessSection,
} from '../components/sections/WhereToBuyAndBusinessSection';
import {
  StatsBandSection,
  ReviewsSection,
  SpiceGuideSection,
  NewsletterSection,
} from '../components/sections/StatsReviewsGuideNewsletter';

export function HomePage({ introDone }) {
  const location = useLocation();

  useEffect(() => {
    document.title = 'BEEJ SPICES — Farm-to-Kitchen Indian Spices | Jaisa Beej, Waisa Bhavishya';
    if (location.hash === '#farm-to-kitchen') {
      const timer = setTimeout(() => {
        document.getElementById('farm-to-kitchen')?.scrollIntoView({ behavior: 'smooth' });
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [location.hash]);

  return (
    <main>
      <HeroSection introDone={introDone} />
      <MarqueeBand />
      <PromiseSection />
      <SpiceRackSection />
      <FarmToKitchenSection />
      <EmpoweringFarmersSection />
      <KotaFacilitySection />
      <WhereToBuySection />
      <ForBusinessSection />
      <StatsBandSection />
      <ReviewsSection />
      <SpiceGuideSection />
      <NewsletterSection />
    </main>
  );
}
