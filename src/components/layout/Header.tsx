'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { useCart } from '@/context/CartContext';

const ANNOUNCEMENTS = [
  'GLOBAL SHIPPING AVAILABLE / FREE OVER $100',
  'COMPLIMENTARY SHIPPING ON ALL DOMESTIC ORDERS',
  'NEW ARRIVALS: THE STREETWEAR DROP IS NOW LIVE'
];

const NAV_LINKS = [
  { label: 'NEW ARRIVALS', href: '/collections/new-arrivals' },
  { label: 'T-SHIRTS', href: '/collections/t-shirts' },
  { label: 'BOTTOMS', href: '/collections/bottoms' },
  { label: 'DRESSES', href: '/collections/dresses' },
  { label: 'ACCESSORIES', href: '/collections/accessories' },
];

export default function Header() {
  const pathname = usePathname();
  const [activeAnnouncement, setActiveAnnouncement] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { openCart, cartCount } = useCart();

  // Announcement bar rotator
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveAnnouncement((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      {/* Announcement Bar */}
      <div className="w-full bg-luna-black dark:bg-luna-white text-luna-white dark:text-luna-black h-8 flex items-center justify-center transition-colors duration-300">
        <div className="overflow-hidden h-4 text-center">
          <p className="text-[10px] md:text-xs font-semibold tracking-extra uppercase animate-pulse select-none">
            {ANNOUNCEMENTS[activeAnnouncement]}
          </p>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 w-full bg-luna-white/95 dark:bg-luna-black/95 backdrop-blur-md border-b border-luna-gray-200/50 dark:border-zinc-800/80 transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 md:h-20 items-center justify-between">
            {/* Left side: Logo */}
            <div className="flex-1 lg:flex-none">
              <Link
                href="/"
                className="font-serif font-bold text-xl md:text-2xl tracking-widest text-luna-black dark:text-luna-white select-none hover:opacity-80 transition-opacity"
              >
                LUNA FLOW
              </Link>
            </div>

            {/* Center: Navigation Links */}
            <nav className="hidden lg:flex space-x-8 xl:space-x-12">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="relative group text-xs font-semibold tracking-widest text-luna-black/75 dark:text-luna-white/75 hover:text-luna-black dark:hover:text-luna-white transition-colors duration-200 py-2"
                  >
                    {link.label}
                    <span
                      className={`absolute bottom-0 left-0 w-full h-[1.5px] bg-luna-black dark:bg-luna-white transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100 ${
                        isActive ? 'scale-x-100' : ''
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Right side: Action Controls */}
            <div className="flex items-center space-x-3 md:space-x-6 justify-end flex-1 lg:flex-none">
              {/* Search Toggle */}
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 text-luna-black dark:text-luna-white hover:opacity-70 transition-opacity focus:outline-none"
                aria-label="Toggle Search"
              >
                <svg className="w-5 h-5 stroke-[1.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              {/* User Account Link */}
              <Link
                href="/account"
                className="p-2 text-luna-black dark:text-luna-white hover:opacity-70 transition-opacity hidden sm:block"
                aria-label="User Account"
              >
                <svg className="w-5 h-5 stroke-[1.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </Link>

              {/* Cart Drawer Toggle */}
              <button
                onClick={openCart}
                className="p-2 text-luna-black dark:text-luna-white hover:opacity-70 transition-opacity relative focus:outline-none cursor-pointer"
                aria-label="Shopping Cart"
              >
                <svg className="w-5 h-5 stroke-[1.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-luna-gold text-luna-black text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold tracking-tight shadow-sm select-none">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Mobile Menu Open Toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="p-2 text-luna-black dark:text-luna-white hover:opacity-70 transition-opacity lg:hidden focus:outline-none"
                aria-label="Open mobile menu"
              >
                <svg className="w-6 h-6 stroke-[1.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Dropdown Search Box */}
        {isSearchOpen && (
          <div className="border-t border-luna-gray-200/50 dark:border-zinc-800/80 bg-luna-white dark:bg-luna-black transition-colors duration-300">
            <div className="mx-auto max-w-3xl px-4 py-4 md:py-6">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  // Trigger search route
                }}
                className="flex items-center"
              >
                <input
                  type="text"
                  placeholder="SEARCH FOR STREETWEAR, ACCESSORIES, NEW COLLECTION..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value.toUpperCase())}
                  className="input-text uppercase placeholder-luna-gray-400 font-medium tracking-wider text-xs md:text-sm"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  className="ml-4 p-2 text-luna-black/50 dark:text-luna-white/50 hover:text-luna-black dark:hover:text-luna-white focus:outline-none"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </form>
            </div>
          </div>
        )}
      </header>

      {/* Slide-out Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          {/* Backdrop overlay */}
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Drawer container */}
          <div className="relative w-full max-w-sm h-full bg-luna-white dark:bg-luna-black p-6 flex flex-col shadow-soft-lg transform transition-transform duration-300 ease-out translate-x-0 border-l border-luna-gray-200/50 dark:border-zinc-800/50">
            {/* Drawer Header */}
            <div className="flex items-center justify-between mb-8">
              <span className="font-serif font-bold text-xl tracking-widest text-luna-black dark:text-white">
                LUNA FLOW
              </span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 -mr-2 text-luna-black dark:text-white focus:outline-none"
                aria-label="Close mobile menu"
              >
                <svg className="w-6 h-6 stroke-[1.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Menu Links */}
            <nav className="flex flex-col space-y-6 text-sm font-semibold tracking-extra">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-bold border-b border-luna-gray-100 dark:border-zinc-900 pb-3 text-luna-black dark:text-luna-white hover:text-luna-gold dark:hover:text-luna-gold transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Mobile Footer Links */}
            <div className="mt-auto border-t border-luna-gray-100 dark:border-zinc-900 pt-6 space-y-4">
              <Link
                href="/account"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center space-x-3 text-sm font-medium text-luna-black/80 dark:text-luna-white/80"
              >
                <svg className="w-5 h-5 stroke-[1.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span>MY ACCOUNT</span>
              </Link>
              <div className="text-[10px] text-luna-gray-500 font-semibold tracking-wider">
                &copy; {new Date().getFullYear()} LUNA FLOW. ALL RIGHTS RESERVED.
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
