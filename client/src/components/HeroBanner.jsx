import Navbar from "./Navbar";
import { HERO_BANNER_GIF } from "../data/products";

export default function HeroBanner({ searchQuery, setSearchQuery }) {
  return (
    <section className="relative overflow-hidden border-b border-[#3B2314]/15 min-h-[340px] md:min-h-[420px] flex flex-col justify-between">
      <img
        src={HERO_BANNER_GIF}
        alt="Nessy & France Sanrio Bakery"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-[#FAF3E0]/55 via-[#FAF3E0]/65 to-[#FAF3E0]/85 backdrop-blur-[1px]" />

      <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <div className="relative z-10 max-w-6xl w-full mx-auto px-6 py-12 md:py-16 flex flex-col items-center text-center">
        <span className="inline-block bg-white/90 text-[#3B2314] text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full border border-[#3B2314]/15 mb-3 shadow-sm">
          Sanrio Friends × Sweet Patisserie
        </span>

        <h1 className="font-serif font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight text-[#3B2314] drop-shadow-[0_2px_8px_rgba(255,255,255,0.95)]">
          Nessy & France
        </h1>

        <p className="text-xs sm:text-sm text-[#3B2314] mt-3 font-semibold max-w-lg leading-relaxed bg-white/75 backdrop-blur-sm px-4 py-2 rounded-2xl border border-[#3B2314]/10">
          Handcrafted Sanrio-inspired pastries, pastel macarons, and keepsake
          bakery boxes baked fresh daily.
        </p>
      </div>
    </section>
  );
}