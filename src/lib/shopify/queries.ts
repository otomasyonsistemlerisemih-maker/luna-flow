import { shopifyFetch } from './client';
import { Product, Collection } from './types';

// GraphQL Fragments
const PRODUCT_FRAGMENT = `
  fragment product on Product {
    id
    handle
    title
    description
    descriptionHtml
    availableForSale
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
      maxVariantPrice {
        amount
        currencyCode
      }
    }
    images(first: 10) {
      edges {
        node {
          url
          altText
          width
          height
        }
      }
    }
    variants(first: 50) {
      edges {
        node {
          id
          title
          availableForSale
          selectedOptions {
            name
            value
          }
          price {
            amount
            currencyCode
          }
          compareAtPrice {
            amount
            currencyCode
          }
          image {
            url
            altText
            width
            height
          }
        }
      }
    }
    options {
      id
      name
      values
    }
    tags
    productType
    vendor
  }
`;

// GraphQL Query definitions
const getProductQuery = `
  query getProduct($handle: String!) {
    product(handle: $handle) {
      ...product
    }
  }
  ${PRODUCT_FRAGMENT}
`;

const getProductsQuery = `
  query getProducts($query: String, $first: Int = 20) {
    products(first: $first, query: $query) {
      edges {
        node {
          ...product
        }
      }
    }
  }
  ${PRODUCT_FRAGMENT}
`;

const getCollectionQuery = `
  query getCollection($handle: String!) {
    collection(handle: $handle) {
      id
      handle
      title
      description
      descriptionHtml
      image {
        url
        altText
        width
        height
      }
      products(first: 50) {
        edges {
          node {
            ...product
          }
        }
      }
    }
  }
  ${PRODUCT_FRAGMENT}
`;

const getCollectionsQuery = `
  query getCollections {
    collections(first: 100) {
      edges {
        node {
          id
          handle
          title
          description
          descriptionHtml
          image {
            url
            altText
            width
            height
          }
        }
      }
    }
  }
`;

// Client wrappers for querying Shopify
export async function getProduct(handle: string): Promise<Product | null> {
  const res = await shopifyFetch<{ product: Product }>({
    query: getProductQuery,
    variables: { handle },
    tags: [`product:${handle}`],
  });
  return res.product || null;
}

export async function getProducts(options?: {
  query?: string;
  first?: number;
}): Promise<Product[]> {
  const res = await shopifyFetch<{ products: { edges: { node: Product }[] } }>({
    query: getProductsQuery,
    variables: {
      query: options?.query,
      first: options?.first || 20,
    },
    tags: ['products'],
  });
  return res.products?.edges.map((edge) => edge.node) || [];
}

export async function getCollection(handle: string): Promise<Collection | null> {
  const res = await shopifyFetch<{ collection: Collection }>({
    query: getCollectionQuery,
    variables: { handle },
    tags: [`collection:${handle}`],
  });
  return res.collection || null;
}

export async function getCollections(): Promise<Collection[]> {
  const res = await shopifyFetch<{ collections: { edges: { node: Collection }[] } }>({
    query: getCollectionsQuery,
    tags: ['collections'],
  });
  return res.collections?.edges.map((edge) => edge.node) || [];
}
