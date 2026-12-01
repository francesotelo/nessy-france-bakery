import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, Sparkles, Clock, Package } from "lucide-react";
import AnnouncementBar from "../components/AnnouncementBar";
import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import CartDrawer from "../components/CartDrawer";
import Footer from "../components/Footer";
import { PRODUCTS } from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = PRODUCTS.find((item) => item._id === id) || PRODUCTS[0];

  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedVariant(product.variants[0]);
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [product]);

  const relatedProducts = PRODUCTS.filter((p) => p._id !== product._id).slice(
    0,
    4
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF3E0]">
      <AnnouncementBar />
      <div className="bg-gradient-to-r from-[#FDE678] to-[#FAD2E1] pb-5 border-b border-[#3B2314]/10">
        <Navbar />
      </div>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 md:px-6 pt-6 pb-12">
        <div className="flex items-center justify-between mb-6 text-xs">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 font-bold text-[#3B2314] hover:opacity-70 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Bakery Menu
          </Link>

          <span className="text-[#8C6D53]">
            Menu / {product.category} /{" "}
            <strong className="text-[#3B2314]">{product.character}</strong>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 bg-white/75 rounded-3xl p-5 sm:p-8 border border-[#3B2314]/10 shadow-sm">
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-white border border-[#3B2314]/10">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            <span className="absolute top-4 left-4 bg-[#FFF5F7] text-[#3B2314] text-xs font-bold px-3.5 py-1 rounded-full border border-[#F9A8D4]">
              {product.character} Edition
            </span>
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#8C6D53] mb-1">
                <span>{product.category}</span>
                <span>•</span>
                <span>
                  {product.readyToShip ? "Baked Fresh Daily" : "Made to Order"}
                </span>
              </div>

              <h1 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#3B2314] leading-tight">
                {product.name}
              </h1>

              <p className="font-serif text-xl sm:text-2xl font-bold text-[#3B2314] mt-3">
                ₱{product.price.toLocaleString("en-PH")}
              </p>

              <p className="text-xs sm:text-sm text-[#3B2314]/85 leading-relaxed mt-4">
                {product.description}
              </p>

              <div className="mt-6">
                <label className="block text-xs font-bold text-[#3B2314] mb-2">
                  Select Box / Option
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => (
                    <button
                      key={variant}
                      onClick={() => setSelectedVariant(variant)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold border transition ${
                        selectedVariant === variant
                          ? "bg-[#3B2314] text-[#FAF3E0] border-[#3B2314]"
                          : "bg-white text-[#3B2314] border-[#3B2314]/25 hover:border-[#3B2314]"
                      }`}
                    >
                      {variant}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <div className="inline-flex items-center border border-[#3B2314] rounded-full bg-white px-3 py-2 text-sm font-bold">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-2 hover:opacity-60"
                  >
                    −
                  </button>
                  <span className="px-4">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-2 hover:opacity-60"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => addToCart(product, quantity, selectedVariant)}
                  className="flex-1 min-w-[200px] py-3 px-6 rounded-full bg-[#FDE678] hover:bg-[#FCD94B] border border-[#3B2314] text-xs sm:text-sm font-bold text-[#3B2314] transition shadow-sm"
                >
                  Add to Cart — ₱
                  {(product.price * quantity).toLocaleString("en-PH")}
                </button>
              </div>

              <div className="mt-7 pt-6 border-t border-[#3B2314]/10 grid grid-cols-2 gap-4 text-xs">
                <div className="flex items-start gap-2.5">
                  <Package className="w-4 h-4 text-[#8C6D53] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#3B2314]">Net Weight</p>
                    <p className="text-[#8C6D53]">{product.weight}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#8C6D53] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-[#3B2314]">Best Enjoyed</p>
                    <p className="text-[#8C6D53]">{product.shelfLife}</p>
                  </div>
                </div>
              </div>

              <div className="mt-5 bg-[#FAF3E0] rounded-2xl p-4 border border-[#3B2314]/10">
                <p className="text-xs font-bold text-[#3B2314] flex items-center gap-1.5 mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#8C6D53]" />
                  Key Bakery Ingredients
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.ingredients.map((ing) => (
                    <span
                      key={ing}
                      className="inline-flex items-center gap-1 bg-white text-[#3B2314] text-[11px] font-medium px-2.5 py-1 rounded-full border border-[#3B2314]/10"
                    >
                      <Check className="w-3 h-3 text-[#2F483E]" />
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className="mt-14">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#3B2314]">
              More Sweet Treats You’ll Love
            </h2>
            <Link
              to="/"
              className="text-xs font-bold text-[#3B2314] underline underline-offset-4"
            >
              View All
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-8">
            {relatedProducts.map((item) => (
              <ProductCard key={item._id} product={item} isLarge={false} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
      <CartDrawer />
    </div>
  );
}