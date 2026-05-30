'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Collection, Product } from '@/lib/shopify/types';

interface CollectionDetailsProps {
  collection: Collection;
}

// Stated filters options lists
const FILTER_OPTIONS = {
  sizes: ['S', 'M', 'L', 'XL'],
  colors: ['Washed Black', 'Ecru', 'Charcoal', 'Slate Blue'],
  prices: [
    { label: 'Under $100', min: 0, max: 100 },
    { label: '$100 to $200', min: 100, max: 200 },
    { label: 'Over $200', min: 200, max: 1000 },
  ]
};

export default function CollectionDetails({ collection }: CollectionDetailsProps) {
  const [activeDropdown, setActiveDropdown] = useState<'size' | 'color' | 'price' | 'sort' | null>(null);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState<{ min: number; max: number } | null>(null);
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'newest'>('featured');

  // Extract products
  const rawProducts = collection.products?.edges.map((edge) => edge.node) || [];
  
  // High-fidelity fallback mock products if Shopify API list is empty (demo mode)
  const products = useMemo(() => {
    if (rawProducts.length > 0) return rawProducts;

    // Return custom category items depending on handle to make the storefront look stunning
    return [
      {
        id: 'p1',
        handle: 'luna-rebel-oversized-hoodie',
        title: 'LUNA REBEL OVERSIZED HOODIE',
        vendor: 'LUNA FLOW CORE',
        priceRange: { minVariantPrice: { amount: '75.00', currencyCode: 'USD' }, maxVariantPrice: { amount: '75.00', currencyCode: 'USD' } },
        images: { edges: [{ node: { url: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&auto=format&fit=crop&q=80', altText: 'Luna Rebel Hoodie' } }] }
      },
      {
        id: 'p2',
        handle: 'cargo-flow-pants',
        title: 'CARGO FLOW PANTS',
        vendor: 'LUNA FLOW CORE',
        priceRange: { minVariantPrice: { amount: '160.00', currencyCode: 'USD' }, maxVariantPrice: { amount: '160.00', currencyCode: 'USD' } },
        images: { edges: [{ node: { url: 'https://images.unsplash.com/photo-1517462964-21fdcec3f25b?w=600&auto=format&fit=crop&q=80', altText: 'Cargo Flow Pants' } }] }
      },
      {
        id: 'p3',
        handle: 'oversized-graphic-tee',
        title: 'OVERSIZED GRAPHIC TEE',
        vendor: 'LUNA FLOW CORE',
        priceRange: { minVariantPrice: { amount: '85.00', currencyCode: 'USD' }, maxVariantPrice: { amount: '85.00', currencyCode: 'USD' } },
        images: { edges: [{ node: { url: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&auto=format&fit=crop&q=80', altText: 'Oversized Graphic Tee' } }] }
      },
      {
        id: 'p4',
        handle: 'mulberry-silk-slip',
        title: 'MULBERRY SILK SLIP',
        vendor: 'LUNA FLOW SILK',
        priceRange: { minVariantPrice: { amount: '240.00', currencyCode: 'USD' }, maxVariantPrice: { amount: '240.00', currencyCode: 'USD' } },
        images: { edges: [{ node: { url: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&auto=format&fit=crop&q=80', altText: 'Mulberry Silk Slip' } }] }
      }
    ] as any as Product[];
  }, [rawProducts]);

  // Client-side filtering & sorting calculations
  const processedProducts = useMemo(() => {
    let list = [...products];

    // Filter by Price Range
    if (selectedPriceRange) {
      list = list.filter((p) => {
        const amt = parseFloat(p.priceRange.minVariantPrice.amount);
        return amt >= selectedPriceRange.min && amt <= selectedPriceRange.max;
      });
    }

    // Sort operations
    if (sortBy === 'price-low') {
      list.sort((a, b) => parseFloat(a.priceRange.minVariantPrice.amount) - parseFloat(b.priceRange.minVariantPrice.amount));
    } else if (sortBy === 'price-high') {
      list.sort((a, b) => parseFloat(b.priceRange.minVariantPrice.amount) - parseFloat(a.priceRange.minVariantPrice.amount));
    }

    return list;
  }, [products, selectedPriceRange, sortBy]);

  const toggleDropdown = (dropdown: 'size' | 'color' | 'price' | 'sort') => {
    setActiveDropdown((prev) => (prev === dropdown ? null : dropdown));
  };

  const handleSizeChange = (size: string) => {
    setSelectedSizes((prev) => 
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const handleColorChange = (color: string) => {
    setSelectedColors((prev) => 
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    );
  };

  const handlePriceRangeSelect = (range: { min: number; max: number }) => {
    setSelectedPriceRange((prev) => 
      prev?.min === range.min && prev?.max === range.max ? null : range
    );
  };

  const clearAllFilters = () => {
    setSelectedSizes([]);
    setSelectedColors([]);
    setSelectedPriceRange(null);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 bg-luna-white dark:bg-luna-black transition-colors duration-300">
      
      {/* Header section with Serif title */}
      <div className="border-b border-luna-gray-200/50 dark:border-zinc-800 pb-6 mb-8 flex flex-col md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-luna-black dark:text-white font-serif uppercase">
            {collection.title}
          </h1>
          <p className="text-xs text-luna-gray-500 mt-2 font-medium tracking-wider">
            {processedProducts.length} {processedProducts.length === 1 ? 'PRODUCT' : 'PRODUCTS'} AVAILABLE
          </p>
        </div>
        {collection.description && (
          <p className="mt-4 md:mt-0 text-xs md:text-sm text-luna-gray-600 dark:text-luna-gray-400 max-w-md leading-relaxed font-medium">
            {collection.description}
          </p>
        )}
      </div>

      {/* Top Filter Bar */}
      <div className="relative border-b border-luna-gray-200/50 dark:border-zinc-800 pb-4 mb-10 flex items-center justify-between z-20">
        
        {/* Left Side: Filter Dropdowns */}
        <div className="flex items-center space-x-6">
          
          {/* Size Dropdown */}
          <div className="relative">
            <button
              onClick={() => toggleDropdown('size')}
              className="flex items-center text-xs font-bold tracking-widest text-luna-black/80 dark:text-luna-white/80 hover:text-luna-black dark:hover:text-luna-white focus:outline-none uppercase"
            >
              SIZE {selectedSizes.length > 0 && `(${selectedSizes.length})`}
              <svg className={`w-3 h-3 ml-2 transition-transform duration-200 ${activeDropdown === 'size' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {activeDropdown === 'size' && (
              <div className="absolute left-0 mt-3.5 bg-white dark:bg-zinc-900 border border-luna-gray-200/50 dark:border-zinc-850 p-4 w-48 shadow-soft-lg flex flex-col space-y-3 z-30">
                {FILTER_OPTIONS.sizes.map((size) => (
                  <label key={size} className="flex items-center space-x-3 cursor-pointer text-xs font-semibold tracking-wider text-luna-black dark:text-luna-white select-none">
                    <input
                      type="checkbox"
                      checked={selectedSizes.includes(size)}
                      onChange={() => handleSizeChange(size)}
                      className="w-3.5 h-3.5 rounded-none accent-luna-gold bg-transparent border-luna-black/10 dark:border-luna-white/10"
                    />
                    <span>{size}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Color Dropdown */}
          <div className="relative">
            <button
              onClick={() => toggleDropdown('color')}
              className="flex items-center text-xs font-bold tracking-widest text-luna-black/80 dark:text-luna-white/80 hover:text-luna-black dark:hover:text-luna-white focus:outline-none uppercase"
            >
              COLOR {selectedColors.length > 0 && `(${selectedColors.length})`}
              <svg className={`w-3 h-3 ml-2 transition-transform duration-200 ${activeDropdown === 'color' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {activeDropdown === 'color' && (
              <div className="absolute left-0 mt-3.5 bg-white dark:bg-zinc-900 border border-luna-gray-200/50 dark:border-zinc-850 p-4 w-52 shadow-soft-lg flex flex-col space-y-3 z-30">
                {FILTER_OPTIONS.colors.map((color) => (
                  <label key={color} className="flex items-center space-x-3 cursor-pointer text-xs font-semibold tracking-wider text-luna-black dark:text-luna-white select-none">
                    <input
                      type="checkbox"
                      checked={selectedColors.includes(color)}
                      onChange={() => handleColorChange(color)}
                      className="w-3.5 h-3.5 rounded-none accent-luna-gold bg-transparent border-luna-black/10"
                    />
                    <span>{color}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Price Dropdown */}
          <div className="relative">
            <button
              onClick={() => toggleDropdown('price')}
              className="flex items-center text-xs font-bold tracking-widest text-luna-black/80 dark:text-luna-white/80 hover:text-luna-black dark:hover:text-luna-white focus:outline-none uppercase"
            >
              PRICE {selectedPriceRange && `(1)`}
              <svg className={`w-3 h-3 ml-2 transition-transform duration-200 ${activeDropdown === 'price' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {activeDropdown === 'price' && (
              <div className="absolute left-0 mt-3.5 bg-white dark:bg-zinc-900 border border-luna-gray-200/50 dark:border-zinc-850 p-4 w-56 shadow-soft-lg flex flex-col space-y-3 z-30">
                {FILTER_OPTIONS.prices.map((range) => {
                  const isChecked = selectedPriceRange?.min === range.min && selectedPriceRange?.max === range.max;
                  return (
                    <label key={range.label} className="flex items-center space-x-3 cursor-pointer text-xs font-semibold tracking-wider text-luna-black dark:text-luna-white select-none">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => handlePriceRangeSelect(range)}
                        className="w-3.5 h-3.5 rounded-none accent-luna-gold bg-transparent border-luna-black/10"
                      />
                      <span>{range.label}</span>
                    </label>
                  );
                })}
              </div>
            )}
          </div>

        </div>

        {/* Right Side: Sorting */}
        <div className="relative">
          <button
            onClick={() => toggleDropdown('sort')}
            className="flex items-center text-xs font-bold tracking-widest text-luna-black dark:text-luna-white focus:outline-none uppercase"
          >
            SORT BY: <span className="text-luna-gold ml-1 font-black">{sortBy === 'featured' ? 'FEATURED' : sortBy === 'price-low' ? 'PRICE: LOW TO HIGH' : sortBy === 'price-high' ? 'PRICE: HIGH TO LOW' : 'NEWEST'}</span>
            <svg className={`w-3 h-3 ml-2 transition-transform duration-200 ${activeDropdown === 'sort' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {activeDropdown === 'sort' && (
            <div className="absolute right-0 mt-3.5 bg-white dark:bg-zinc-900 border border-luna-gray-200/50 dark:border-zinc-850 w-52 shadow-soft-lg flex flex-col z-30 py-2">
              <button
                onClick={() => { setSortBy('featured'); setActiveDropdown(null); }}
                className="w-full text-left px-4 py-2.5 text-xs font-semibold tracking-wider text-luna-black dark:text-white hover:bg-luna-gray-50 dark:hover:bg-zinc-800"
              >
                FEATURED
              </button>
              <button
                onClick={() => { setSortBy('price-low'); setActiveDropdown(null); }}
                className="w-full text-left px-4 py-2.5 text-xs font-semibold tracking-wider text-luna-black dark:text-white hover:bg-luna-gray-50 dark:hover:bg-zinc-800"
              >
                PRICE: LOW TO HIGH
              </button>
              <button
                onClick={() => { setSortBy('price-high'); setActiveDropdown(null); }}
                className="w-full text-left px-4 py-2.5 text-xs font-semibold tracking-wider text-luna-black dark:text-white hover:bg-luna-gray-50 dark:hover:bg-zinc-800"
              >
                PRICE: HIGH TO LOW
              </button>
              <button
                onClick={() => { setSortBy('newest'); setActiveDropdown(null); }}
                className="w-full text-left px-4 py-2.5 text-xs font-semibold tracking-wider text-luna-black dark:text-white hover:bg-luna-gray-50 dark:hover:bg-zinc-800"
              >
                NEWEST
              </button>
            </div>
          )}
        </div>

      </div>

      {/* Active filters pill display */}
      {(selectedSizes.length > 0 || selectedColors.length > 0 || selectedPriceRange) && (
        <div className="flex flex-wrap gap-2 items-center mb-8">
          <span className="text-[9px] tracking-widest font-black text-luna-gray-400 uppercase mr-2">
            ACTIVE FILTERS:
          </span>
          {selectedSizes.map((size) => (
            <button
              key={size}
              onClick={() => handleSizeChange(size)}
              className="badge flex items-center space-x-1.5 hover:border-luna-black dark:hover:border-luna-white"
            >
              <span>SIZE: {size}</span>
              <span className="text-[10px] text-luna-gray-400 font-bold">×</span>
            </button>
          ))}
          {selectedColors.map((color) => (
            <button
              key={color}
              onClick={() => handleColorChange(color)}
              className="badge flex items-center space-x-1.5 hover:border-luna-black dark:hover:border-luna-white"
            >
              <span>COLOR: {color}</span>
              <span className="text-[10px] text-luna-gray-400 font-bold">×</span>
            </button>
          ))}
          {selectedPriceRange && (
            <button
              onClick={() => setSelectedPriceRange(null)}
              className="badge flex items-center space-x-1.5 hover:border-luna-black dark:hover:border-luna-white"
            >
              <span>PRICE: {selectedPriceRange.min === 0 ? `UNDER $100` : selectedPriceRange.min === 200 ? `OVER $200` : `$100 - $200`}</span>
              <span className="text-[10px] text-luna-gray-400 font-bold">×</span>
            </button>
          )}
          <button
            onClick={clearAllFilters}
            className="text-[9px] tracking-widest font-bold text-luna-gold hover:underline uppercase ml-2"
          >
            CLEAR ALL
          </button>
        </div>
      )}

      {/* Dynamic Product Grid */}
      {processedProducts.length === 0 ? (
        <div className="flex h-72 flex-col items-center justify-center text-center">
          <svg className="w-10 h-10 stroke-[1.5] text-luna-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
          </svg>
          <p className="text-sm font-semibold tracking-widest text-luna-gray-500 uppercase">
            No products match the selected criteria.
          </p>
          <button
            onClick={clearAllFilters}
            className="mt-6 btn-secondary py-3 text-2xs tracking-widest"
          >
            CLEAR ACTIVE FILTERS
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 lg:gap-x-8">
          {processedProducts.map((product) => {
            const featuredImage = product.images?.edges[0]?.node;
            const price = product.priceRange.minVariantPrice;
            const formattedPrice = new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: price.currencyCode,
            }).format(parseFloat(price.amount));

            return (
              <Link key={product.id} href={`/products/${product.handle}`} className="group flex flex-col">
                <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden bg-luna-gray-50 dark:bg-luna-charcoal relative aspect-[3/4]">
                  {featuredImage ? (
                    <Image
                      src={featuredImage.url}
                      alt={featuredImage.altText || product.title}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-zinc-400">
                      No Image
                    </div>
                  )}
                </div>
                <div className="mt-4 flex flex-col justify-between flex-1">
                  <div>
                    <span className="text-[9px] tracking-widest font-bold text-luna-gray-500 uppercase block mb-1">
                      {product.vendor || 'LUNA FLOW'}
                    </span>
                    <h3 className="text-xs md:text-sm font-bold tracking-widest text-luna-black dark:text-white uppercase leading-tight group-hover:underline">
                      {product.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs font-semibold text-luna-gray-600 dark:text-luna-gray-300">
                    {formattedPrice}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      )}

    </div>
  );
}
