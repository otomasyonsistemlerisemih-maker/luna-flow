export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 bg-luna-black flex flex-col items-center justify-center text-white select-none animate-fade-in">
      
      {/* Center Hypnotic Spinner */}
      <div className="relative flex items-center justify-center w-32 h-32">
        {/* Outer Circular Track Spinner */}
        <div className="absolute w-full h-full rounded-full border border-zinc-800 border-t-luna-gold animate-spin-slow" />
        
        {/* Inner Branding Typography */}
        <div className="flex flex-col items-center justify-center z-10">
          <span className="font-serif font-bold text-[11px] tracking-widest text-zinc-200 uppercase animate-pulse">
            LUNA
          </span>
          <span className="font-serif font-bold text-[9px] tracking-widest text-zinc-400 uppercase mt-0.5 animate-pulse">
            FLOW
          </span>
        </div>
      </div>

      {/* Editorial Bottom Subtitle */}
      <div className="absolute bottom-12 flex flex-col items-center text-center">
        <span className="text-[8px] sm:text-[9px] font-bold tracking-extra text-zinc-500 dark:text-zinc-600 uppercase">
          ELEVATING URBAN MOTION // LOADING DROPS...
        </span>
      </div>

    </div>
  );
}
