import { Link } from 'react-router';
import { SearchX } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta.ts';
import { PageBanner } from '../components/layout/PageBanner.tsx';
import { EmptyPage } from '../components/journal/EmptyPage.tsx';

export default function NotFoundPage() {
  useDocumentMeta({ title: 'Page not found' });
  return (
    <>
      <PageBanner title="This page drifted away" lead="The link may be old, or the piece moved shelves." />
      <div className="page pb-[var(--spacing-section)]">
        <EmptyPage title="A piece is missing here" text="Try the catalog, or start again from the first page." mark={<SearchX size={30} aria-hidden="true" />}>
          <Link to="/shop" viewTransition className="btn btn-primary">
            Browse the catalog
          </Link>
          <Link to="/" viewTransition className="btn">
            Go to the home page
          </Link>
        </EmptyPage>
      </div>
    </>
  );
}
