'use client';

import Link from 'next/link';

export default function Footer() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Newsletter registration logic
  };

  return (
    <footer className="bg-luna-black text-luna-gray-400 border-t border-zinc-900 mt-auto transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        
        {/* Upper Section: Newsletter & Sustainability Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 pb-16 border-b border-zinc-900">
          
          {/* Left Side: Newsletter sign-up */}
          <div className="flex flex-col max-w-md">
            <span className="text-[10px] font-bold tracking-extra text-luna-gold uppercase mb-2">
              NEWSLETTER
            </span>
            <h3 className="text-lg font-bold tracking-widest text-white uppercase font-serif mb-4">
              JOIN THE FLOW
            </h3>
            <p className="text-xs text-luna-gray-500 mb-6 font-medium leading-relaxed">
              Subscribe to receive early drop notifications, exclusive access passes, and streetwear updates.
            </p>
            <form onSubmit={handleSubmit} className="flex items-center relative">
              <input
                type="email"
                required
                placeholder="ENTER YOUR EMAIL ADDRESS"
                className="w-full bg-transparent border-b border-zinc-800 text-white py-3 pr-10 text-xs font-bold tracking-wider placeholder-zinc-600 focus:outline-none focus:border-luna-gold transition-colors duration-300 rounded-none uppercase"
              />
              <button
                type="submit"
                className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-zinc-500 hover:text-white focus:outline-none transition-colors duration-300"
                aria-label="Subscribe"
              >
                <svg className="w-4 h-4 stroke-[2.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </form>
          </div>

          {/* Right Side: Sustainability Statement */}
          <div className="flex flex-col lg:pl-10">
            <span className="text-[10px] font-bold tracking-extra text-luna-gold uppercase mb-2">
              SUSTAINABILITY
            </span>
            <h3 className="text-lg font-bold tracking-widest text-white uppercase font-serif mb-4">
              MADE TO ORDER
            </h3>
            <p className="text-xs text-luna-gray-500 font-medium leading-relaxed">
              Every single LUNA FLOW garment is printed and crafted on-demand upon your purchase. By avoiding bulk stockpiling, we eliminate fabric surplus waste and reduce our environmental footprint. Zero overproduction. Zero fashion waste. Conscious streetwear for the modern world.
            </p>
          </div>

        </div>

        {/* Middle Section: Navigation Columns */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 py-16 text-xs border-b border-zinc-900/50">
          
          {/* Column 1: Shop */}
          <div className="flex flex-col space-y-4">
            <span className="font-bold tracking-widest text-white uppercase">SHOP</span>
            <ul className="space-y-2.5 font-medium">
              <li>
                <Link href="/collections/all" className="hover:text-white transition-colors duration-200 uppercase">
                  ALL PRODUCTS
                </Link>
              </li>
              <li>
                <Link href="/collections/new-arrivals" className="hover:text-white transition-colors duration-200 uppercase">
                  NEW DROPS
                </Link>
              </li>
              <li>
                <Link href="/collections/best-sellers" className="hover:text-white transition-colors duration-200 uppercase">
                  BEST SELLERS
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Support */}
          <div className="flex flex-col space-y-4">
            <span className="font-bold tracking-widest text-white uppercase">SUPPORT</span>
            <ul className="space-y-2.5 font-medium">
              <li>
                <Link href="/pages/size-guide" className="hover:text-white transition-colors duration-200 uppercase">
                  SIZE GUIDE
                </Link>
              </li>
              <li>
                <Link href="/pages/shipping-returns" className="hover:text-white transition-colors duration-200 uppercase">
                  SHIPPING & RETURNS
                </Link>
              </li>
              <li>
                <Link href="/pages/contact-us" className="hover:text-white transition-colors duration-200 uppercase">
                  CONTACT US
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal */}
          <div className="flex flex-col space-y-4 col-span-2 md:col-span-1">
            <span className="font-bold tracking-widest text-white uppercase">LEGAL</span>
            <ul className="space-y-2.5 font-medium">
              <li>
                <Link href="/pages/privacy-policy" className="hover:text-white transition-colors duration-200 uppercase">
                  PRIVACY POLICY
                </Link>
              </li>
              <li>
                <Link href="/pages/terms-service" className="hover:text-white transition-colors duration-200 uppercase">
                  TERMS OF SERVICE
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Section: Giant typography brand block */}
        <div className="pt-16 flex flex-col items-center">
          
          {/* Giant full-screen brand text */}
          <span className="text-[12vw] md:text-[14vw] font-serif font-black tracking-tighter text-zinc-900 select-none text-center leading-none block w-full uppercase py-4">
            LUNA FLOW
          </span>

          {/* Small copyrights & social links */}
          <div className="w-full flex flex-col md:flex-row items-center justify-between text-[10px] tracking-extra font-bold text-zinc-600 dark:text-zinc-500 uppercase mt-8 gap-4">
            <span>
              &copy; {new Date().getFullYear()} LUNA FLOW. ALL RIGHTS RESERVED.
            </span>
            <div className="flex items-center space-x-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors duration-200"
              >
                INSTAGRAM
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors duration-200"
              >
                TIKTOK
              </a>
            </div>
          </div>

        </div>

      </div>
    </footer>
  );
}
