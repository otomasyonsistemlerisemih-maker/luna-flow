import Link from 'next/link';
import Image from 'next/image';
import { getCollections, getProducts } from '@/lib/shopify/queries';
import { Product, Collection } from '@/lib/shopify/types';
import Hero from '@/components/home/Hero';
import NewDrops from '@/components/home/NewDrops';

// Mock data to fall back on if Shopify configuration is missing
const MOCK_COLLECTIONS: Collection[] = [
  {
    id: 'mock-1',
    handle: 'summer-essentials',
    title: 'Summer Essentials',
    description: 'Lightweight fabrics and flowing silhouettes for warm days.',
    descriptionHtml: '<p>Lightweight fabrics and flowing silhouettes for warm days.</p>',
    image: {
      url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop&q=80',
      altText: 'Summer Essentials Collection'
    }
  },
  {
    id: 'mock-2',
    handle: 'knitwear',
    title: 'Modern Knitwear',
    description: 'Cozy textures and premium yarns for effortless layering.',
    descriptionHtml: '<p>Cozy textures and premium yarns for effortless layering.</p>',
    image: {
      url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=800&auto=format&fit=crop&q=80',
      altText: 'Modern Knitwear Collection'
    }
  },
  {
    id: 'mock-3',
    handle: 'accessories',
    title: 'Architectural Accessories',
    description: 'Sculptural leather goods and minimalist hardware.',
    descriptionHtml: '<p>Sculptural leather goods and minimalist hardware.</p>',
    image: {
      url: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop&q=80',
      altText: 'Architectural Accessories Collection'
    }
  }
];

const MOCK_PRODUCTS: Product[] = [
  {
    id: 'mock-p1',
    handle: 'silk-slip-dress',
    title: 'Silk Slip Dress',
    description: 'A bias-cut dress crafted from heavy-weight mulberry silk.',
    descriptionHtml: '<p>A bias-cut dress crafted from heavy-weight mulberry silk.</p>',
    availableForSale: true,
    priceRange: {
      minVariantPrice: { amount: '220.00', currencyCode: 'USD' },
      maxVariantPrice: { amount: '220.00', currencyCode: 'USD' }
    },
    images: {
      edges: [
        {
          cursor: '',
          node: {
            url: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800&auto=format&fit=crop&q=80',
            altText: 'Silk Slip Dress'
          }
        }
      ],
      pageInfo: { hasNextPage: false, hasPreviousPage: false }
    },
    variants: {
      edges: [],
      pageInfo: { hasNextPage: false, hasPreviousPage: false }
    },
    options: [],
    tags: ['dress', 'silk']
  },
  {
    id: 'mock-p2',
    handle: 'linen-oversized-shirt',
    title: 'Linen Oversized Shirt',
    description: 'An airy, relaxed-fit shirt woven from European flax.',
    descriptionHtml: '<p>An airy, relaxed-fit shirt woven from European flax.</p>',
    availableForSale: true,
    priceRange: {
      minVariantPrice: { amount: '120.00', currencyCode: 'USD' },
      maxVariantPrice: { amount: '120.00', currencyCode: 'USD' }
    },
    images: {
      edges: [
        {
          cursor: '',
          node: {
            url: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&auto=format&fit=crop&q=80',
            altText: 'Linen Oversized Shirt'
          }
        }
      ],
      pageInfo: { hasNextPage: false, hasPreviousPage: false }
    },
    variants: {
      edges: [],
      pageInfo: { hasNextPage: false, hasPreviousPage: false }
    },
    options: [],
    tags: ['shirt', 'linen']
  },
  {
    id: 'mock-p3',
    handle: 'sculptural-leather-tote',
    title: 'Sculptural Leather Tote',
    description: 'Crafted from vegetable-tanned calfskin with hand-painted edges.',
    descriptionHtml: '<p>Crafted from vegetable-tanned calfskin with hand-painted edges.</p>',
    availableForSale: true,
    priceRange: {
      minVariantPrice: { amount: '340.00', currencyCode: 'USD' },
      maxVariantPrice: { amount: '340.00', currencyCode: 'USD' }
    },
    images: {
      edges: [
        {
          cursor: '',
          node: {
            url: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&auto=format&fit=crop&q=80',
            altText: 'Sculptural Leather Tote'
          }
        }
      ],
      pageInfo: { hasNextPage: false, hasPreviousPage: false }
    },
    variants: {
      edges: [],
      pageInfo: { hasNextPage: false, hasPreviousPage: false }
    },
    options: [],
    tags: ['bag', 'leather']
  },
  {
    id: 'mock-p4',
    handle: 'tailored-wool-trousers',
    title: 'Tailored Wool Trousers',
    description: 'High-waisted trousers crafted from Italian wool-twill.',
    descriptionHtml: '<p>High-waisted trousers crafted from Italian wool-twill.</p>',
    availableForSale: true,
    priceRange: {
      minVariantPrice: { amount: '180.00', currencyCode: 'USD' },
      maxVariantPrice: { amount: '180.00', currencyCode: 'USD' }
    },
    images: {
      edges: [
        {
          cursor: '',
          node: {
            url: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&auto=format&fit=crop&q=80',
            altText: 'Tailored Wool Trousers'
          }
        }
      ],
      pageInfo: { hasNextPage: false, hasPreviousPage: false }
    },
    variants: {
      edges: [],
      pageInfo: { hasNextPage: false, hasPreviousPage: false }
    },
    options: [],
    tags: ['pants', 'wool']
  }
];

export default async function Home() {
  let collections: Collection[] = [];
  let products: Product[] = [];
  let isDemo = false;

  try {
    // Attempt fetching real Shopify Storefront API data
    collections = await getCollections();
    products = await getProducts({ first: 4 });
  } catch (error) {
    console.warn('Shopify Storefront API credentials missing or invalid, using mock data.');
    collections = MOCK_COLLECTIONS;
    products = MOCK_PRODUCTS;
    isDemo = true;
  }

  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      {/* Alert banner if credentials are not configured */}
      {isDemo && (
        <div className="bg-amber-500/10 text-amber-800 dark:text-amber-300 border-b border-amber-500/20 px-4 py-3 text-sm text-center font-medium">
          ⚠️ Running in DEMO mode. Set up your Shopify Storefront API keys in <code className="bg-amber-500/20 px-1.5 py-0.5 rounded font-mono">.env.local</code> to fetch your real inventory.
        </div>
      )}



      {/* Editorial Hero Section */}
      <Hero />

      {/* Collections Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white mb-8">
          Shop by Collection
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {collections.map((collection) => (
            <Link
              key={collection.id}
              href={`/collections/${collection.handle}`}
              className="relative group block overflow-hidden rounded-lg aspect-[3/4] bg-zinc-100 dark:bg-zinc-800"
            >
              {collection.image && (
                <Image
                  src={collection.image.url}
                  alt={collection.image.altText || collection.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6">
                <h3 className="text-xl font-bold text-white mb-2">{collection.title}</h3>
                <p className="text-sm text-zinc-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {collection.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* New Drops Asymmetric Section */}
      <NewDrops />


    </div>
  );
}
