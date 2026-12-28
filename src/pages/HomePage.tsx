import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { useDocumentMeta } from '../hooks/useDocumentMeta.ts';
import { Hero } from '../components/home/Hero.tsx';
import { StickersBand } from '../components/home/StickersBand.tsx';
import { PickThree } from '../components/home/PickThree.tsx';

export default function HomePage() {
  useDocumentMeta({});
  const { hash } = useLocation();

  useEffect(() => {
    const id = hash.slice(1);
    if (id !== 'stickers' && id !== 'pick') return;
    const t = window.setTimeout(() => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }, 60);
    return () => window.clearTimeout(t);
  }, [hash]);

  return (
    <>
      <Hero />
      <StickersBand />
      <PickThree />
    </>
  );
}
