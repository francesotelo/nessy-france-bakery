import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product, isLarge }) {
  const { addToCart } = useCart();
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  return (
    <article
      className={`group flex flex-col ${
        isLarge ? "col-span-2" : "col-span-1"
      }`}
    >
      <Link
        to={`/product/${product._id}`}
        className="relative aspect-square w-full rounded-2xl overflow-hidden bg-white border border-[#3B2314]/10 shadow-[0_2px_10px_rgba(59,35,20,0.05)] block"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <span className="absolute top-3 left-3 bg-[#FFF5F7]/95 text-[#3B2314] text-[10px] font-semibold px-2.5 py-1 rounded-full border border-[#F9A8D4]">
          {product.character}
        </span>

        {!product.readyToShip && (
          <span className="absolute top-3 right-3 bg-[#3B2314] text-[#FAF3E0] text-[10px] font-semibold px-2.5 py-1 rounded-full">
            Pre-order
          </span>
        )}

        <button
          onClick={handleQuickAdd}
          className="absolute bottom-3 right-3 bg-[#FDE678] hover:bg-[#FCD94B] text-[#3B2314] border border-[#3B2314] rounded-full px-3.5 py-1.5 text-xs font-semibold flex items-center gap-1 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 shadow-sm"
        >
          <Plus className="w-3.5 h-3.5" />
          Add
        </button>
      </Link>

      <div className="pt-2.5 flex flex-col gap-1">
        <Link
          to={`/product/${product._id}`}
          className="text-xs md:text-[13px] font-bold text-[#3B2314] leading-snug group-hover:underline"
        >
          {product.name}
        </Link>

        <div className="flex items-center gap-1.5 my-0.5">
          {product.colors.map((color) => (
            <button
              key={color}
              onClick={() => setSelectedColor(color)}
              aria-label="Select palette"
              className={`w-3 h-3 rounded-full border border-[#3B2314]/20 transition-transform ${
                selectedColor === color
                  ? "ring-1 ring-offset-1 ring-[#3B2314] scale-110"
                  : "opacity-80 hover:opacity-100"
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>

        <p className="font-serif text-xs text-[#8C6D53] font-semibold">
          ₱{product.price.toLocaleString("en-PH")}
        </p>
      </div>
    </article>
  );
}