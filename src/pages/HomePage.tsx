import { useDocumentMeta } from '../hooks/useDocumentMeta.ts';
import { Hero } from '../components/home/Hero.tsx';
import { Collections } from '../components/home/Collections.tsx';
import { HowToOrder } from '../components/home/HowToOrder.tsx';
import { NewArrivals } from '../components/home/NewArrivals.tsx';
import { BrandNote, SocialBand } from '../components/home/Closing.tsx';

export default function HomePage() {
  useDocumentMeta({});
  return (
    <>
      <Hero />
      <NewArrivals />
      <Collections />
      <HowToOrder />
      <BrandNote />
      <SocialBand />
    </>
  );
}
