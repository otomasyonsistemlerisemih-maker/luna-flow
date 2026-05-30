'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function CartDrawer() {
  const { cartItems, isOpen, closeCart, updateQuantity, removeItem, subtotal, cartCount } = useCart();
  const [isRedirecting, setIsRedirecting] = useState(false);

  // Handle body scroll locking
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleCheckout = async () => {
    setIsRedirecting(true);
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          items: cartItems.map((item) => ({
            variantId: item.id,
            quantity: item.quantity,
          })),
        }),
      });

      const data = await response.json();
      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
      } else {
        throw new Error(data.error || 'Failed to create checkout');
      }
    } catch (error) {
      console.error('Checkout redirect error:', error);
      alert('Checkout failed. Please try again.');
      setIsRedirecting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      
      {/* Backdrop overlay */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300"
        onClick={closeCart}
      />

      {/* Cart Drawer Panel */}
      <div className="relative w-full max-w-md h-full bg-luna-white dark:bg-luna-black p-6 flex flex-col shadow-2xl transform transition-transform duration-300 ease-out translate-x-0 border-l border-luna-gray-200/50 dark:border-zinc-800/80 z-50">
        
        {/* Header Section */}
        <div className="flex items-center justify-between border-b border-luna-gray-200/50 dark:border-zinc-800 pb-5">
          <span className="font-bold tracking-widest text-xs uppercase text-luna-black dark:text-white">
            YOUR CART ({cartCount} ITEMS)
          </span>
          <button
            onClick={closeCart}
            className="p-2 -mr-2 text-luna-black dark:text-white hover:opacity-75 focus:outline-none"
            aria-label="Close cart"
          >
            <svg className="w-5 h-5 stroke-[1.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Cart Items List (Scrollable Area) */}
        <div className="flex-1 overflow-y-auto py-6 space-y-6">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <svg className="w-12 h-12 stroke-[1] text-luna-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <p className="text-sm font-semibold tracking-wider text-luna-gray-500 uppercase">
                YOUR CART IS EMPTY
              </p>
              <button
                onClick={closeCart}
                className="mt-6 btn-secondary py-3 text-2xs tracking-widest"
              >
                CONTINUE SHOPPING
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="flex gap-4 items-start pb-6 border-b border-luna-gray-100 dark:border-zinc-900 last:border-none last:pb-0">
                
                {/* Item Thumbnail */}
                <div className="relative w-20 aspect-[3/4] overflow-hidden bg-luna-gray-50 dark:bg-luna-charcoal flex-shrink-0">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover object-center"
                    sizes="80px"
                  />
                </div>

                {/* Item Info & Actions */}
                <div className="flex-1 flex flex-col h-full justify-between">
                  <div>
                    <h3 className="text-xs font-bold tracking-widest text-luna-black dark:text-white uppercase leading-tight hover:underline mb-1">
                      <Link href={`/products/${item.handle}`} onClick={closeCart}>
                        {item.title}
                      </Link>
                    </h3>
                    <p className="text-[10px] tracking-wider font-semibold text-luna-gray-500 uppercase">
                      Size: {item.size} / Color: {item.color}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    {/* Quantity Selector */}
                    <div className="flex items-center border border-luna-black/10 dark:border-luna-white/10 select-none">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="px-2.5 py-1.5 text-xs text-luna-black/50 dark:text-luna-white/50 hover:text-luna-black dark:hover:text-luna-white"
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="px-3 py-1.5 text-xs font-bold text-luna-black dark:text-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="px-2.5 py-1.5 text-xs text-luna-black/50 dark:text-luna-white/50 hover:text-luna-black dark:hover:text-luna-white"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    {/* Price and Remove Button */}
                    <div className="flex flex-col items-end">
                      <span className="text-xs font-semibold text-luna-black dark:text-white">
                        {new Intl.NumberFormat('en-US', {
                          style: 'currency',
                          currency: 'USD',
                        }).format(item.price * item.quantity)}
                      </span>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-[10px] tracking-widest font-bold text-luna-gray-400 hover:text-luna-black dark:hover:text-luna-white uppercase mt-2.5 focus:outline-none"
                      >
                        REMOVE
                      </button>
                    </div>
                  </div>

                </div>

              </div>
            ))
          )}
        </div>

        {/* Bottom Checkout Panel (Fixed at the bottom of the drawer) */}
        {cartItems.length > 0 && (
          <div className="border-t border-luna-gray-200/50 dark:border-zinc-800 pt-6 mt-auto">
            <div className="flex justify-between items-center mb-3">
              <span className="text-2xs font-bold tracking-widest uppercase text-luna-gray-500">
                SUBTOTAL
              </span>
              <span className="text-lg font-bold tracking-wider text-luna-black dark:text-white">
                {new Intl.NumberFormat('en-US', {
                  style: 'currency',
                  currency: 'USD',
                }).format(subtotal)}
              </span>
            </div>
            <p className="text-[10px] text-luna-gray-400 font-semibold tracking-wider mb-6">
              Shipping and taxes calculated at checkout.
            </p>
            <button
              onClick={handleCheckout}
              disabled={isRedirecting}
              className="w-full btn-primary py-4.5 font-bold tracking-widest text-xs uppercase hover:bg-luna-charcoal transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {isRedirecting ? 'REDIRECTING TO CHECKOUT...' : 'PROCEED TO CHECKOUT'}
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
