import Image from 'next/image';
import Link from 'next/link';

interface ProductDrop {
  id: string;
  handle: string;
  title: string;
  category: string;
  price: string;
  image: string;
  status: 'LIMITED DROP' | 'SOLD OUT' | 'NEW ARRIVAL';
  tall?: boolean;
}

const NEW_DROPS: ProductDrop[] = [
  {
    id: 'drop-1',
    handle: 'cargo-flow-pants',
    title: 'CARGO FLOW PANTS',
    category: 'BOTTOMS',
    price: '160.00',
    image: 'https://images.unsplash.com/photo-1517462964-21fdcec3f25b?w=1000&auto=format&fit=crop&q=80',
    status: 'LIMITED DROP',
    tall: true
  },
  {
    id: 'drop-2',
    handle: 'oversized-graphic-tee',
    title: 'OVERSIZED GRAPHIC TEE',
    category: 'T-SHIRTS',
    price: '85.00',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800&auto=format&fit=crop&q=80',
    status: 'NEW ARRIVAL'
  },
  {
    id: 'drop-3',
    handle: 'mulberry-silk-slip',
    title: 'MULBERRY SILK SLIP',
    category: 'DRESSES',
    price: '240.00',
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&auto=format&fit=crop&q=80',
    status: 'SOLD OUT'
  },
  {
    id: 'drop-4',
    handle: 'asymmetric-knit-dress',
    title: 'ASYMMETRIC KNIT DRESS',
    category: 'DRESSES',
    price: '195.00',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&auto=format&fit=crop&q=80',
    status: 'LIMITED DROP',
    tall: true
  }
];

export default function NewDrops() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 bg-luna-white dark:bg-luna-black transition-colors duration-300">
      
      {/* Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-luna-gray-200/50 dark:border-zinc-800 pb-8 mb-12">
        <div>
          <span className="text-[10px] font-bold tracking-extra text-luna-gold uppercase mb-2 block">
            THE CURRENT COLLECTION
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-luna-black dark:text-white font-serif uppercase">
            NEW DROPS
          </h2>
        </div>
        <p className="text-xs md:text-sm text-luna-gray-500 mt-4 md:mt-0 max-w-xs leading-relaxed font-medium">
          Limited runs, custom heavyweights, and premium dye processes. Once sold out, they will not restock.
        </p>
      </div>

      {/* Staggered Staggered / Asymmetric Masonry Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        
        {/* Column 1 (Left): Spans 5 cols on large desktop, holds a very tall product card */}
        <div className="lg:col-span-5 flex flex-col">
          <ProductCard product={NEW_DROPS[0]} aspect="aspect-[3/4] lg:h-[620px]" />
        </div>

        {/* Column 2 (Center): Spans 4 cols on large desktop, holds two smaller stacked cards */}
        <div className="lg:col-span-4 flex flex-col space-y-12">
          <ProductCard product={NEW_DROPS[1]} aspect="aspect-[4/5]" />
          <ProductCard product={NEW_DROPS[2]} aspect="aspect-[4/5]" />
        </div>

        {/* Column 3 (Right): Spans 3 cols on large desktop, holds one offset tall card */}
        <div className="lg:col-span-3 flex flex-col lg:pt-20">
          <ProductCard product={NEW_DROPS[3]} aspect="aspect-[3/4] lg:h-[500px]" />
        </div>

      </div>

      {/* Editorial Bottom Link */}
      <div className="flex justify-end mt-16">
        <Link 
          href="/collections/new-arrivals" 
          className="relative group text-xs font-bold tracking-widest text-luna-black dark:text-luna-white uppercase pb-1"
        >
          VIEW ALL DROPS
          <span className="absolute bottom-0 right-0 w-full h-[1.5px] bg-luna-black dark:bg-luna-white transform scale-x-0 origin-right transition-transform duration-300 group-hover:scale-x-100 group-hover:origin-left" />
        </Link>
      </div>

    </section>
  );
}

// Internal reusable Product Card sub-component for staggered grids
function ProductCard({ product, aspect }: { product: ProductDrop; aspect: string }) {
  const isSoldOut = product.status === 'SOLD OUT';
  const isLimited = product.status === 'LIMITED DROP';
  
  return (
    <Link href={`/products/${product.handle}`} className="group flex flex-col relative w-full">
      
      {/* Image Container with smooth hover zoom */}
      <div className={`relative w-full overflow-hidden bg-luna-gray-50 dark:bg-luna-charcoal ${aspect} rounded-none`}>
        
        {/* Status Badge overlay */}
        <div className="absolute top-4 left-4 z-10 pointer-events-none">
          {isSoldOut ? (
            <span className="badge">
              SOLD OUT
            </span>
          ) : isLimited ? (
            <span className="badge-accent">
              LIMITED DROP
            </span>
          ) : (
            <span className="badge bg-luna-black text-luna-white dark:bg-luna-white dark:text-luna-black border-none">
              NEW
            </span>
          )}
        </div>

        <Image
          src={product.image}
          alt={product.title}
          fill
          className={`object-cover object-center ${
            isSoldOut ? 'opacity-60 grayscale' : 'group-hover:scale-105'
          } transition-transform duration-700 ease-out`}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      {/* Details Block */}
      <div className="mt-4 flex justify-between items-start">
        <div className="max-w-[80%]">
          <span className="text-[9px] tracking-widest font-bold text-luna-gray-500 dark:text-luna-gray-400 block mb-1">
            {product.category}
          </span>
          <h3 className="text-xs md:text-sm font-bold tracking-widest text-luna-black dark:text-luna-white uppercase leading-tight group-hover:underline">
            {product.title}
          </h3>
        </div>
        <span className="text-xs font-semibold text-luna-gray-600 dark:text-luna-gray-300 whitespace-nowrap">
          ${product.price}
        </span>
      </div>

    </Link>
  );
}
