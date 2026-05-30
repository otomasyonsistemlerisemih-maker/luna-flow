import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProduct, getProducts } from '@/lib/shopify/queries';
import ProductDetails from '@/components/product/ProductDetails';
import { Product } from '@/lib/shopify/types';

interface ProductPageProps {
  params: Promise<{ handle: string }>;
}

const MOCK_PRODUCT: Product = {
  id: 'mock-rebel-hoodie',
  handle: 'luna-rebel-oversized-hoodie',
  title: 'LUNA REBEL OVERSIZED HOODIE',
  description: 'Elevated heavyweight hoodie designed with dropped shoulders and a relaxed, oversized drape. Built to flow naturally with streetwear coordinates.',
  descriptionHtml: '<p>Elevated heavyweight hoodie designed with dropped shoulders and a relaxed, oversized drape. Built to flow naturally with streetwear coordinates.</p>',
  availableForSale: true,
  priceRange: {
    minVariantPrice: { amount: '75.00', currencyCode: 'USD' },
    maxVariantPrice: { amount: '75.00', currencyCode: 'USD' }
  },
  images: {
    edges: [],
    pageInfo: { hasNextPage: false, hasPreviousPage: false }
  },
  variants: {
    edges: [],
    pageInfo: { hasNextPage: false, hasPreviousPage: false }
  },
  options: [],
  tags: ['hoodie', 'streetwear'],
  vendor: 'LUNA FLOW CORE'
};

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { handle } = await params;
  
  try {
    let product = await getProduct(handle);
    if (!product && handle === MOCK_PRODUCT.handle) {
      product = MOCK_PRODUCT;
    }

    if (!product) {
      return {
        title: 'Product Not Found',
        description: 'The requested product could not be found.',
      };
    }

    const featuredImage = product.images?.edges[0]?.node?.url || 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=1000&auto=format&fit=crop&q=80';

    return {
      title: product.title,
      description: product.description || `Shop the premium ${product.title} at LUNA FLOW.`,
      openGraph: {
        title: `${product.title} | LUNA FLOW`,
        description: product.description || `Shop the premium ${product.title} at LUNA FLOW.`,
        images: [
          {
            url: featuredImage,
            alt: product.title,
          }
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: `${product.title} | LUNA FLOW`,
        description: product.description || `Shop the premium ${product.title} at LUNA FLOW.`,
        images: [featuredImage],
      }
    };
  } catch (error) {
    return {
      title: 'LUNA FLOW Storefront',
    };
  }
}

export async function generateStaticParams() {
  try {
    const products = await getProducts({ first: 20 });
    const paths = products.map((product) => ({
      handle: product.handle,
    }));
    
    // Add mock path so it compiles static pages correctly
    paths.push({ handle: MOCK_PRODUCT.handle });
    return paths;
  } catch (error) {
    return [{ handle: MOCK_PRODUCT.handle }];
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { handle } = await params;
  let product: Product | null = null;

  try {
    product = await getProduct(handle);
  } catch (error) {
    console.error('Error fetching product from Shopify:', error);
  }

  // Fallback to mock product in demo mode
  if (!product && handle === MOCK_PRODUCT.handle) {
    product = MOCK_PRODUCT;
  }

  if (!product) {
    notFound();
  }

  return <ProductDetails product={product} />;
}
