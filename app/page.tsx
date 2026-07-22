import type { Metadata } from 'next';
import { CTASection } from '@/components/home/CTASection';
import { Hero } from '@/components/home/Hero';
import { WhoWeAre } from '@/components/home/WhoWeAre';
import { WhyChooseUs } from '@/components/home/WhyChooseUs';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata({
  title: 'Value-Added Agro-Products, Built in Nigeria',
  description:
    'Ubah Crops Limited processes garri, catfish, ethanol, starch and sorbitol at scale across Anambra, Ebonyi and Enugu — closing the gap between what Nigerian farmers grow and what the market needs.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhoWeAre />
      <WhyChooseUs />
      <CTASection />
    </>
  );
}
