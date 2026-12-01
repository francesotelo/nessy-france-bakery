import { useState } from "react";
import { X, ChevronDown, ArrowRight } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function CartDrawer() {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    totalItems,
    subtotal,
    orderNote,
    setOrderNote,
  } = useCart();

  const [isNoteOpen, setIsNoteOpen] = useState(false);

  if (!isCartOpen) return null;

  const freeShippingThreshold = 1500;
  const remainingForFreeShipping = Math.max(
    0,
    freeShippingThreshold - subtotal
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        onClick={() => setIsCartOpen(false)}
        className="fixed inset-0 bg-[#3B2314]/35 backdrop-blur-[1px] transition-opacity"
      />

      <aside className="relative z-10 w-full max-w-md bg-[#FAF3E0] h-full shadow-2xl flex flex-col justify-between border-l border-[#3B2314]/15">
        <div className="p-6 pb-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <h2 className="font-serif text-2xl font-bold text-[#3B2314]">
                Your Cart
              </h2>
              <span className="bg-[#2F483E] text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            </div>

            <button
              onClick={() => setIsCartOpen(false)}
              aria-label="Close cart"
              className="w-8 h-8 rounded-full bg-[#2F483E] text-white flex items-center justify-center hover:opacity-90 transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-[#FDE678] text-[#3B2314] text-xs font-semibold text-center py-2.5 px-4 rounded-full border border-[#3B2314]/15">
            {remainingForFreeShipping === 0
              ? "You Unlocked Free Metro Manila Shipping!"
              : `Add ₱${remainingForFreeShipping.toLocaleString("en-PH")} more for Free Shipping!`}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 divide-y divide-[#3B2314]/10">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <p className="font-serif text-lg font-bold text-[#3B2314]">
                Your bakery box is empty
              </p>
              <p className="text-xs text-[#8C6D53] mt-1">
                Pick some sweet Sanrio pastries from Nessy & France!
              </p>
            </div>
          ) : (
            cartItems.map(({ product, quantity, variant }) => (
              <div
                key={`${product._id}-${variant}`}
                className="py-5 flex gap-4"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-20 h-20 rounded-xl object-cover shrink-0 border border-[#3B2314]/10 bg-white"
                />

                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-bold text-[#3B2314] leading-snug">
                        {product.name}
                      </h4>
                      <p className="text-[11px] text-[#8C6D53] mt-0.5">
                        {variant} · ₱{product.price.toLocaleString("en-PH")}
                      </p>
                    </div>

                    <span className="font-serif text-sm font-semibold text-[#3B2314] whitespace-nowrap">
                      ₱{(product.price * quantity).toLocaleString("en-PH")}
                    </span>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="inline-flex items-center border border-[#3B2314]/40 rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold">
                      <button
                        onClick={() => updateQuantity(product._id, variant, -1)}
                        className="px-1.5 text-[#3B2314] hover:opacity-60"
                      >
                        −
                      </button>
                      <span className="px-2.5">{quantity}</span>
                      <button
                        onClick={() => updateQuantity(product._id, variant, 1)}
                        className="px-1.5 text-[#3B2314] hover:opacity-60"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(product._id, variant)}
                      className="text-xs text-[#8C6D53] hover:text-[#3B2314] underline underline-offset-2"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-6 pt-3 border-t border-[#3B2314]/15 bg-[#FAF3E0]">
          <div className="border-b border-[#3B2314]/15 pb-3 mb-4">
            <button
              onClick={() => setIsNoteOpen(!isNoteOpen)}
              className="w-full flex items-center justify-between text-xs font-semibold text-[#3B2314] py-1"
            >
              <span>Add gift card message or order note</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  isNoteOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isNoteOpen && (
              <textarea
                rows={2}
                value={orderNote}
                onChange={(e) => setOrderNote(e.target.value)}
                placeholder="Write a sweet dedication or rider note..."
                className="mt-2 w-full rounded-xl bg-white border border-[#3B2314]/20 p-2.5 text-xs focus:outline-none focus:border-[#3B2314]"
              />
            )}
          </div>

          <div className="space-y-2.5">
            <button
              onClick={() => setIsCartOpen(false)}
              className="w-full py-3 rounded-full bg-white border border-[#3B2314] text-xs font-bold text-[#3B2314] hover:bg-[#FAF3E0] transition"
            >
              View Cart ({totalItems})
            </button>

            <button
              onClick={() =>
                alert(
                  `Nessy & France Checkout Ready! Total: ₱${subtotal.toLocaleString(
                    "en-PH"
                  )}`
                )
              }
              className="w-full py-3 rounded-full bg-[#FDE678] hover:bg-[#FCD94B] border border-[#3B2314] text-xs font-bold text-[#3B2314] transition shadow-sm"
            >
              Check Out – ₱{subtotal.toLocaleString("en-PH")}
            </button>
          </div>

          <p className="text-[11px] text-[#8C6D53] text-center mt-3">
            Tax included and Same-Day Grab/Lalamove delivery calculated at checkout
          </p>

          <button
            onClick={() => setIsCartOpen(false)}
            className="mt-3 w-full flex items-center justify-center gap-1.5 text-xs font-bold text-[#3B2314] hover:opacity-70 transition"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </aside>
    </div>
  );
}