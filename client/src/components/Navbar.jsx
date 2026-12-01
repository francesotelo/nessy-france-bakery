import { Link } from "react-router-dom";
import { Search, User, ShoppingBag, ChevronDown } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Navbar({ searchQuery, setSearchQuery }) {
  const { setIsCartOpen, totalItems } = useCart();

  return (
    <header className="w-full max-w-6xl mx-auto px-4 pt-4 relative z-20">
      <nav className="bg-white/95 backdrop-blur-sm rounded-full px-5 md:px-8 py-2.5 shadow-sm border border-[#3B2314]/10 flex items-center justify-between gap-4">
        <div className="hidden md:flex items-center gap-6 text-xs font-medium text-[#3B2314]">
          <Link to="/" className="flex items-center gap-1 hover:opacity-70 transition">
            Menu <ChevronDown className="w-3.5 h-3.5" />
          </Link>
          <a href="#story" className="hover:opacity-70 transition">
            Our Bakery
          </a>
          <a href="#sanrio" className="hover:opacity-70 transition">
            Sanrio Collab
          </a>
          <a href="#contact" className="hover:opacity-70 transition">
            Contact
          </a>
        </div>

        <Link
          to="/"
          className="font-serif font-extrabold text-lg sm:text-xl md:text-2xl tracking-tight text-[#3B2314] flex items-start"
        >
          Nessy & France
          <span className="text-[10px] ml-0.5 mt-1">®</span>
        </Link>

        <div className="flex items-center gap-3 md:gap-4 text-[#3B2314]">
          {setSearchQuery && (
            <div className="hidden sm:flex items-center bg-[#FAF3E0] rounded-full px-3 py-1 border border-[#3B2314]/10">
              <Search className="w-3.5 h-3.5 text-[#8C6D53] mr-1.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search treats..."
                className="bg-transparent text-xs focus:outline-none w-24 lg:w-32 placeholder:text-[#8C6D53]"
              />
            </div>
          )}

          <button
            aria-label="Account"
            className="p-1.5 hover:bg-[#FAF3E0] rounded-full transition"
          >
            <User className="w-4 h-4" />
          </button>

          <button
            onClick={() => setIsCartOpen(true)}
            aria-label="Open cart"
            className="relative p-1.5 hover:bg-[#FAF3E0] rounded-full transition"
          >
            <ShoppingBag className="w-4 h-4" />
            {totalItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-[#2F483E] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>

          <div className="hidden lg:flex items-center gap-2 pl-2 border-l border-[#3B2314]/15 text-[11px] font-semibold">
            <span className="inline-flex items-center gap-1 bg-[#FFF5F7] px-2.5 py-0.5 rounded-full border border-[#F9A8D4]">
              PHP ₱
            </span>
          </div>
        </div>
      </nav>
    </header>
  );
}