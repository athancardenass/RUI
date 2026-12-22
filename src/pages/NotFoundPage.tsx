import { Link } from 'react-router';
import { SearchX } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta.ts';
import { PageBanner } from '../components/layout/PageBanner.tsx';
import { EmptyPage } from '../components/journal/EmptyPage.tsx';

export default function NotFoundPage() {
  useDocumentMeta({ title: 'Page not found' });
  return (
    <>
      <PageBanner title="This page peeled off" />
      <div className="page pb-[var(--spacing-section)]">
        <EmptyPage mark={<SearchX size={30} aria-hidden="true" />}>
          <Link to="/shop" viewTransition className="btn btn-primary">
            Shop
          </Link>
          <Link to="/" viewTransition className="btn">
            Home
          </Link>
        </EmptyPage>
      </div>
    </>
  );
}
