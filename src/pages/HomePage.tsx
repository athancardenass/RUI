import { useDocumentMeta } from '../hooks/useDocumentMeta.ts';
import { Hero } from '../components/home/Hero.tsx';
import { StickerEnvelope } from '../components/home/StickerEnvelope.tsx';
import { Collections } from '../components/home/Collections.tsx';
import { HowToOrder } from '../components/home/HowToOrder.tsx';
import { NewArrivals } from '../components/home/NewArrivals.tsx';

export default function HomePage() {
  useDocumentMeta({});
  return (
    <>
      <Hero />
      <StickerEnvelope />
      <NewArrivals />
      <Collections />
      <HowToOrder />
    </>
  );
}
