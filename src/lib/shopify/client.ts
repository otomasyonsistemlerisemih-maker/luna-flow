import { ShopifyResponse } from './types';

const domain = process.env.SHOPIFY_STORE_DOMAIN;
const accessToken = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;
const apiVersion = process.env.SHOPIFY_STOREFRONT_API_VERSION || '2024-04';
const defaultRevalidate = process.env.SHOPIFY_REVALIDATE_SECONDS 
  ? parseInt(process.env.SHOPIFY_REVALIDATE_SECONDS, 10) 
  : 3600;

export class ShopifyError extends Error {
  status: number;
  errors?: any[];

  constructor({ status, message, errors }: { status: number; message: string; errors?: any[] }) {
    super(message);
    this.name = 'ShopifyError';
    this.status = status;
    this.errors = errors;
  }
}

interface ShopifyFetchParams {
  query: string;
  variables?: Record<string, any>;
  cache?: RequestCache;
  tags?: string[];
  revalidate?: number;
}

export async function shopifyFetch<T>({
  query,
  variables = {},
  cache = 'force-cache',
  tags = [],
  revalidate = defaultRevalidate
}: ShopifyFetchParams): Promise<T> {
  if (!domain || !accessToken) {
    throw new Error(
      'Missing Shopify Storefront API credentials. Please set SHOPIFY_STORE_DOMAIN and SHOPIFY_STOREFRONT_ACCESS_TOKEN in your environment variables.'
    );
  }

  // Clean the domain to prevent double https/slashes
  const cleanDomain = domain.replace(/^https?:\/\//, '').replace(/\/$/, '');
  const endpoint = `https://${cleanDomain}/api/${apiVersion}/graphql.json`;

  const options: RequestInit = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': accessToken,
    },
    // Next.js specific caching configuration
    ...(cache === 'force-cache'
      ? { cache, next: { revalidate, tags } }
      : { cache, next: { tags } })
  };

  try {
    const res = await fetch(endpoint, {
      ...options,
      body: JSON.stringify({ query, variables }),
    });

    if (!res.ok) {
      throw new ShopifyError({
        status: res.status,
        message: `Network response was not ok: ${res.statusText}`,
      });
    }

    const result = (await res.json()) as ShopifyResponse<T>;

    if (result.errors) {
      throw new ShopifyError({
        status: 200,
        message: result.errors[0]?.message || 'GraphQL Query Error',
        errors: result.errors,
      });
    }

    return result.data;
  } catch (error) {
    if (error instanceof ShopifyError) {
      throw error;
    }
    throw new Error(`Failed to fetch from Shopify: ${(error as Error).message}`);
  }
}
