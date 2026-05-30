import { NextResponse } from 'next/server';
import { shopifyFetch } from '@/lib/shopify/client';

// Shopify Storefront API cartCreate GraphQL Mutation
const CART_CREATE_MUTATION = `
  mutation cartCreate($input: CartInput!) {
    cartCreate(input: $input) {
      cart {
        id
        checkoutUrl
      }
      userErrors {
        field
        message
      }
    }
  }
`;

interface CheckoutItem {
  variantId: string;
  quantity: number;
}

interface ShopifyCartCreateResponse {
  cartCreate: {
    cart: {
      id: string;
      checkoutUrl: string;
    } | null;
    userErrors: {
      field: string[];
      message: string;
    }[];
  };
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { items } = body as { items: CheckoutItem[] };

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: 'Invalid cart items. Please provide a non-empty array of items.' },
        { status: 400 }
      );
    }

    const domain = process.env.SHOPIFY_STORE_DOMAIN;
    const accessToken = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;

    // Graceful fallback if credentials are not configured (Demo Mode)
    if (!domain || !accessToken) {
      console.warn('Shopify Storefront API credentials missing. Simulating checkout URL.');
      return NextResponse.json({
        checkoutUrl: 'https://checkout.shopify.com/c/mock-checkout-session-luna-flow',
        isDemo: true
      });
    }

    // Map frontend cart properties to Shopify Storefront API GraphQL input types
    const lines = items.map((item) => {
      // Ensure Shopify GID format: gid://shopify/ProductVariant/XYZ
      let merchandiseId = item.variantId;
      if (!merchandiseId.startsWith('gid://shopify/ProductVariant/')) {
        // Parse raw number or append base
        const cleanId = merchandiseId.replace(/[^0-9]/g, '');
        merchandiseId = `gid://shopify/ProductVariant/${cleanId || '1234567890'}`;
      }

      return {
        merchandiseId,
        quantity: item.quantity,
      };
    });

    // Fire mutation call
    const res = await shopifyFetch<ShopifyCartCreateResponse>({
      query: CART_CREATE_MUTATION,
      variables: {
        input: {
          lines,
        },
      },
      cache: 'no-store', // Checkouts should always fetch freshly
    });

    const userErrors = res.cartCreate?.userErrors || [];
    if (userErrors.length > 0) {
      return NextResponse.json(
        { 
          error: `Shopify Cart creation failed: ${userErrors[0].message}`,
          details: userErrors 
        },
        { status: 422 }
      );
    }

    const checkoutUrl = res.cartCreate?.cart?.checkoutUrl;
    if (!checkoutUrl) {
      return NextResponse.json(
        { error: 'Failed to retrieve checkout URL from Shopify Storefront response.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ checkoutUrl, isDemo: false });
  } catch (error) {
    console.error('Checkout API error:', error);
    return NextResponse.json(
      { error: `Internal checkout redirection failure: ${(error as Error).message}` },
      { status: 500 }
    );
  }
}
