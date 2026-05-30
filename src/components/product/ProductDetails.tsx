'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { Product } from '@/lib/shopify/types';
import SizeGuideDrawer from '@/components/product/SizeGuideDrawer';

interface ProductDetailsProps {
  product: Product;
}

// Fallback high-fidelity details if mock values are needed
const FALLBACK_PRODUCT_DATA = {
  colors: [
    { name: 'Charcoal', value: '#1C1C1C' },
    { name: 'Ecru', value: '#EAE6DF' },
    { name: 'Slate Blue', value: '#8A9BA8' },
  ],
  sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  images: [
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=1000&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=1000&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1556911261-6bd7411a2fa7?w=1000&auto=format&fit=crop&q=80'
  ]
};

export default function ProductDetails({ product }: ProductDetailsProps) {
  const [selectedColor, setSelectedColor] = useState(FALLBACK_PRODUCT_DATA.colors[0].name);
  const [selectedSize, setSelectedSize] = useState('M');
  const [expandedSection, setExpandedSection] = useState<'description' | 'sustainability' | 'shipping' | null>('description');
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const { addItem } = useCart();

  // Shopify images or fallback list
  const rawImages = product.images?.edges.map((edge) => edge.node.url) || [];
  const images = rawImages.length > 0 ? rawImages : FALLBACK_PRODUCT_DATA.images;

  const price = product.priceRange?.minVariantPrice;
  const displayPrice = price 
    ? new Intl.NumberFormat('en-US', { style: 'currency', currency: price.currencyCode }).format(parseFloat(price.amount))
    : '$75.00';

  const toggleSection = (section: 'description' | 'sustainability' | 'shipping') => {
    setExpandedSection((prev) => (prev === section ? null : section));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 bg-luna-white dark:bg-luna-black transition-colors duration-300">
      <div className="flex flex-col lg:flex-row lg:items-start lg:gap-x-12 xl:gap-x-16">
        
        {/* Left Side: Editorial Scrollable Image List (60% width on Desktop) */}
        <div className="w-full lg:w-[60%] flex flex-col space-y-6 md:space-y-8">
          {images.map((imgUrl, index) => (
            <div key={index} className="relative aspect-[3/4] w-full overflow-hidden bg-luna-gray-50 dark:bg-luna-charcoal">
              <Image
                src={imgUrl}
                alt={`${product.title} - View ${index + 1}`}
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 60vw"
                priority={index === 0}
              />
            </div>
          ))}
        </div>

        {/* Right Side: Sticky Details Panel (40% width on Desktop) */}
        <div className="w-full lg:w-[40%] mt-10 lg:mt-0 lg:sticky lg:top-24 h-fit">
          
          {/* Vendor & Category */}
          <span className="text-[10px] tracking-extra font-bold text-luna-gold uppercase block mb-2">
            {product.vendor || 'LUNA FLOW CORE'} // NEW ARRIVAL
          </span>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-luna-black dark:text-white font-serif uppercase leading-none mb-3">
            {product.title || 'LUNA REBEL OVERSIZED HOODIE'}
          </h1>

          {/* Price */}
          <p className="text-2xl font-bold tracking-wider text-luna-black dark:text-luna-white mb-8">
            {displayPrice}
          </p>

          <hr className="border-luna-gray-200 dark:border-zinc-800 mb-8" />

          {/* Color Selector */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-3">
              <span className="text-2xs font-bold tracking-widest uppercase text-luna-black/80 dark:text-luna-white/80">
                COLOR: <span className="text-luna-black dark:text-luna-white font-black">{selectedColor}</span>
              </span>
            </div>
            <div className="flex space-x-3">
              {FALLBACK_PRODUCT_DATA.colors.map((color) => {
                const isActive = selectedColor === color.name;
                return (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all ${
                      isActive 
                        ? 'border-luna-black dark:border-luna-white scale-110' 
                        : 'border-luna-black/10 dark:border-luna-white/10 hover:border-luna-black/30'
                    }`}
                    style={{ backgroundColor: color.value }}
                    aria-label={`Select color ${color.name}`}
                  />
                );
              })}
            </div>
          </div>

          {/* Size Selector */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-3">
              <span className="text-2xs font-bold tracking-widest uppercase text-luna-black/80 dark:text-luna-white/80">
                SIZE: <span className="text-luna-black dark:text-luna-white font-black">{selectedSize}</span>
              </span>
              <button
                onClick={() => setIsSizeGuideOpen(true)}
                className="text-2xs font-bold tracking-widest uppercase text-luna-gold hover:underline focus:outline-none cursor-pointer"
              >
                SIZE GUIDE
              </button>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {FALLBACK_PRODUCT_DATA.sizes.map((size) => {
                const isActive = selectedSize === size;
                return (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`border py-3 text-xs font-bold tracking-widest transition-all rounded-none ${
                      isActive
                        ? 'border-luna-black bg-luna-black text-luna-white dark:border-luna-white dark:bg-luna-white dark:text-luna-black'
                        : 'border-luna-black/10 dark:border-luna-white/10 text-luna-black dark:text-luna-white hover:border-luna-black dark:hover:border-luna-white'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Add to Cart Button */}
          <div className="mb-8">
            <button
              onClick={() => {
                addItem({
                  id: `${product.id || 'mock-id'}-${selectedColor.toLowerCase().replace(/\s+/g, '-')}-${selectedSize.toLowerCase()}`,
                  title: product.title || 'LUNA REBEL OVERSIZED HOODIE',
                  handle: product.handle || 'luna-rebel-oversized-hoodie',
                  price: price ? parseFloat(price.amount) : 75.00,
                  image: images[0],
                  color: selectedColor,
                  size: selectedSize
                });
              }}
              className="w-full btn-primary py-4.5 font-bold tracking-widest text-xs uppercase hover:bg-luna-charcoal transition-all"
            >
              ADD TO CART
            </button>
          </div>

          {/* Information Accordions (Expandable tabs) */}
          <div className="border-t border-luna-gray-200 dark:border-zinc-800 space-y-1">
            
            {/* Tab 1: Description & Fit */}
            <div className="border-b border-luna-gray-200 dark:border-zinc-800 py-3">
              <button
                onClick={() => toggleSection('description')}
                className="w-full flex items-center justify-between py-2 text-left focus:outline-none"
              >
                <span className="text-xs font-bold tracking-widest text-luna-black dark:text-luna-white uppercase">
                  DESCRIPTION & FIT
                </span>
                <span className="text-base text-luna-black/50 dark:text-luna-white/50 font-semibold select-none">
                  {expandedSection === 'description' ? '−' : '+'}
                </span>
              </button>
              {expandedSection === 'description' && (
                <div className="mt-2 pr-6 text-xs text-luna-gray-600 dark:text-luna-gray-300 space-y-2 leading-relaxed">
                  <p>
                    {product.description || 'Elevated heavyweight hoodie designed with dropped shoulders and a relaxed, oversized drape. Built to flow naturally with streetwear coordinates.'}
                  </p>
                  <ul className="list-disc pl-4 space-y-1 mt-2 font-medium">
                    <li>Oversized fit, dropped shoulders</li>
                    <li>Heavyweight organic cotton blend (450 GSM)</li>
                    <li>Double-lined structured hood without drawcords</li>
                    <li>Ethically dyed and pre-shrunk</li>
                  </ul>
                </div>
              )}
            </div>

            {/* Tab 2: Print on Demand & Sustainability */}
            <div className="border-b border-luna-gray-200 dark:border-zinc-800 py-3">
              <button
                onClick={() => toggleSection('sustainability')}
                className="w-full flex items-center justify-between py-2 text-left focus:outline-none"
              >
                <span className="text-xs font-bold tracking-widest text-luna-black dark:text-luna-white uppercase">
                  MADE TO ORDER & SUSTAINABILITY
                </span>
                <span className="text-base text-luna-black/50 dark:text-luna-white/50 font-semibold select-none">
                  {expandedSection === 'sustainability' ? '−' : '+'}
                </span>
              </button>
              {expandedSection === 'sustainability' && (
                <div className="mt-2 pr-6 text-xs text-luna-gray-600 dark:text-luna-gray-300 leading-relaxed">
                  <p>
                    LUNA FLOW operations run on a sustainable custom made-to-order manufacturing model. By avoiding bulk stockpiling, we eliminate fabric surplus waste and reduce our environmental footprint. Each drop item is individually printed and tailored upon order confirmation.
                  </p>
                </div>
              )}
            </div>

            {/* Tab 3: Shipping & Returns */}
            <div className="border-b border-luna-gray-200 dark:border-zinc-800 py-3">
              <button
                onClick={() => toggleSection('shipping')}
                className="w-full flex items-center justify-between py-2 text-left focus:outline-none"
              >
                <span className="text-xs font-bold tracking-widest text-luna-black dark:text-luna-white uppercase">
                  SHIPPING & RETURNS
                </span>
                <span className="text-base text-luna-black/50 dark:text-luna-white/50 font-semibold select-none">
                  {expandedSection === 'shipping' ? '−' : '+'}
                </span>
              </button>
              {expandedSection === 'shipping' && (
                <div className="mt-2 pr-6 text-xs text-luna-gray-600 dark:text-luna-gray-300 space-y-2 leading-relaxed">
                  <p>
                    All items ship from our eco-fulfillment hubs. Because items are custom tailored, processing times take between 2 to 4 business days before tracking numbers activate.
                  </p>
                  <ul className="list-disc pl-4 space-y-1 font-medium">
                    <li>Domestic US Delivery: 3–5 business days</li>
                    <li>Global International Delivery: 7–14 business days</li>
                    <li>Returns: Easy 30-day exchange window for store credit</li>
                  </ul>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>
      <SizeGuideDrawer isOpen={isSizeGuideOpen} onClose={() => setIsSizeGuideOpen(false)} />
    </div>
  );
}
