import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCollection, getCollections } from '@/lib/shopify/queries';
import CollectionDetails from '@/components/collection/CollectionDetails';
import { Collection } from '@/lib/shopify/types';

interface CollectionPageProps {
  params: Promise<{ handle: string }>;
}

const MOCK_COLLECTIONS: Record<string, Collection> = {
  'summer-essentials': {
    id: 'mock-c1',
    handle: 'summer-essentials',
    title: 'Summer Essentials',
    description: 'Lightweight fabrics and flowing silhouettes for warm days.',
    descriptionHtml: '<p>Lightweight fabrics and flowing silhouettes for warm days.</p>'
  },
  'knitwear': {
    id: 'mock-c2',
    handle: 'knitwear',
    title: 'Modern Knitwear',
    description: 'Cozy textures and premium yarns for effortless layering.',
    descriptionHtml: '<p>Cozy textures and premium yarns for effortless layering.</p>'
  },
  'accessories': {
    id: 'mock-c3',
    handle: 'accessories',
    title: 'Architectural Accessories',
    description: 'Sculptural leather goods and minimalist hardware.',
    descriptionHtml: '<p>Sculptural leather goods and minimalist hardware.</p>'
  }
};

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
  const { handle } = await params;

  try {
    let collection = await getCollection(handle);
    if (!collection && MOCK_COLLECTIONS[handle]) {
      collection = MOCK_COLLECTIONS[handle];
    }

    if (!collection) {
      return {
        title: 'Collection Not Found - LUNA FLOW',
        description: 'The requested collection could not be found.',
      };
    }

    return {
      title: `${collection.title} - LUNA FLOW`,
      description: collection.description || `Shop the ${collection.title} collection at LUNA FLOW.`,
    };
  } catch (error) {
    return {
      title: 'LUNA FLOW Storefront',
    };
  }
}

export async function generateStaticParams() {
  try {
    const collections = await getCollections();
    const paths = collections.map((collection) => ({
      handle: collection.handle,
    }));
    
    // Add mock handles for static compilation
    Object.keys(MOCK_COLLECTIONS).forEach((handle) => {
      if (!paths.some((p) => p.handle === handle)) {
        paths.push({ handle });
      }
    });

    return paths;
  } catch (error) {
    return Object.keys(MOCK_COLLECTIONS).map((handle) => ({ handle }));
  }
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { handle } = await params;
  let collection: Collection | null = null;

  try {
    collection = await getCollection(handle);
  } catch (error) {
    console.error('Error fetching collection from Shopify:', error);
  }

  // Fallback to mock collection in demo mode
  if (!collection && MOCK_COLLECTIONS[handle]) {
    collection = MOCK_COLLECTIONS[handle];
  }

  if (!collection) {
    notFound();
  }

  return <CollectionDetails collection={collection} />;
}
