import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-16 bg-gradient-to-r from-[#FDE678] to-[#FAD2E1] border-t border-[#3B2314]/15 text-[#3B2314]">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="font-serif font-extrabold text-2xl">
            Nessy & France®
          </span>
          <p className="text-xs text-[#3B2314]/80 mt-1">
            Sanrio-Inspired Artisan Bakery & Keepsake Treats — Manila, PH
          </p>
        </div>

        <div className="flex flex-wrap gap-6 text-xs font-semibold">
          <Link to="/" className="hover:underline">
            Pastry Menu
          </Link>
          <a href="#story" className="hover:underline">
            Our Story
          </a>
          <a href="#delivery" className="hover:underline">
            Delivery Info
          </a>
          <a href="#contact" className="hover:underline">
            Contact Us
          </a>
        </div>

        <p className="text-[11px] text-[#3B2314]/75">
          © 2026 Nessy & France Bakery
        </p>
      </div>
    </footer>
  );
}