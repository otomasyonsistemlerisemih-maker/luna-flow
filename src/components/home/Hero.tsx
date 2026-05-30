import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <div className="relative w-full bg-luna-white dark:bg-luna-black transition-colors duration-300">
      {/* Split-screen Magazine Layout Container */}
      <div className="flex flex-col lg:flex-row min-h-[70vh] lg:min-h-[85vh] w-full border-b border-luna-gray-200/50 dark:border-zinc-900">
        
        {/* Left Side: Large Editorial Look (60% width on Desktop) */}
        <div className="relative w-full lg:w-[60%] min-h-[50vh] lg:min-h-auto flex flex-col justify-end p-6 md:p-12 lg:p-16 overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1600&auto=format&fit=crop&q=80"
            alt="Luna Flow Streetwear Editorial"
            fill
            className="object-cover object-center brightness-[0.75] dark:brightness-[0.6] hover:scale-105 transition-transform duration-700 ease-out"
            priority
          />
          
          {/* Overlay Typography Content */}
          <div className="relative z-10 max-w-xl text-white">
            <span className="text-[10px] font-bold tracking-extra uppercase text-luna-gold mb-3 block">
              LUNA FLOW STYLING // DROP 01
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6 font-serif leading-none">
              REDEFINE <br className="hidden sm:block" />
              THE STREETS
            </h1>
            <p className="text-xs sm:text-sm font-medium tracking-wide text-zinc-200 mb-8 max-w-sm">
              Elevated structures, premium heavyweights, and architectural silhouettes tailored for modern comfort.
            </p>
            <div>
              <Link href="/collections/new-arrivals" className="btn-primary inline-flex bg-white text-black hover:bg-zinc-100 dark:bg-white dark:text-black dark:hover:bg-zinc-100 px-10 py-4 font-bold border-none text-xs">
                SHOP THE DROP
              </Link>
            </div>
          </div>
        </div>

        {/* Right Side: Secondary Look (40% width on Desktop) */}
        <div className="relative hidden lg:flex w-[40%] flex-col justify-between p-12 overflow-hidden bg-luna-cream dark:bg-luna-charcoal transition-colors duration-300">
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1554412933-514a83d2f3c8?w=1200&auto=format&fit=crop&q=80"
              alt="Luna Flow Detail Look"
              fill
              className="object-cover object-center brightness-95 dark:brightness-75 opacity-90 hover:scale-105 transition-transform duration-700 ease-out"
            />
          </div>

          {/* Secondary Editorial Info */}
          <div className="relative z-10 flex flex-col h-full justify-between text-white mix-blend-difference">
            <div className="text-right">
              <span className="text-[9px] font-bold tracking-widest block uppercase text-luna-gold">
                VOL. 26 // STREET CULTURE
              </span>
            </div>
            <div>
              <h2 className="text-3xl font-extrabold tracking-wide uppercase font-serif leading-none mb-3">
                URBAN FLOW
              </h2>
              <p className="text-[10px] tracking-widest font-semibold max-w-[200px]">
                MINIMAL DESIGN. UNCOMPROMISED COMFORT.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Infinite Scrolling Marquee */}
      <div className="relative w-full overflow-hidden border-b border-luna-gray-200 dark:border-zinc-800 bg-luna-black dark:bg-luna-white text-luna-white dark:text-luna-black py-4 select-none transition-colors duration-300">
        <div className="flex w-[200%] animate-marquee">
          {/* First loop text */}
          <div className="flex shrink-0 justify-around w-1/2 text-[10px] md:text-xs font-semibold tracking-extra uppercase">
            <span>LUNA FLOW // NEW DROP LIVE</span>
            <span className="text-luna-gold">•</span>
            <span>WORLDWIDE SHIPPING</span>
            <span className="text-luna-gold">•</span>
            <span>SUSTAINABLE FABRICS</span>
            <span className="text-luna-gold">•</span>
            <span>ELEVATED STREETWEAR</span>
            <span className="text-luna-gold">•</span>
          </div>
          {/* Second identical loop text for seamless continuous scroll */}
          <div className="flex shrink-0 justify-around w-1/2 text-[10px] md:text-xs font-semibold tracking-extra uppercase">
            <span>LUNA FLOW // NEW DROP LIVE</span>
            <span className="text-luna-gold">•</span>
            <span>WORLDWIDE SHIPPING</span>
            <span className="text-luna-gold">•</span>
            <span>SUSTAINABLE FABRICS</span>
            <span className="text-luna-gold">•</span>
            <span>ELEVATED STREETWEAR</span>
            <span className="text-luna-gold">•</span>
          </div>
        </div>
      </div>
    </div>
  );
}
