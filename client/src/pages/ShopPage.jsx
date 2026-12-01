import { useMemo, useState } from "react";
import AnnouncementBar from "../components/AnnouncementBar";
import HeroBanner from "../components/HeroBanner";
import CharacterSlider from "../components/CharacterSlider";
import FilterBar from "../components/FilterBar";
import ProductCard from "../components/ProductCard";
import CartDrawer from "../components/CartDrawer";
import Footer from "../components/Footer";
import { PRODUCTS } from "../data/products";

export default function ShopPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCharacter, setSelectedCharacter] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [priceFilter, setPriceFilter] = useState("all");
  const [readyOnly, setReadyOnly] = useState(false);
  const [sortBy, setSortBy] = useState("bestselling");
  const [gridMode, setGridMode] = useState("editorial");

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.character.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCharacter =
        selectedCharacter === "All" ||
        item.character.toLowerCase() === selectedCharacter.toLowerCase() ||
        item.character === "All Characters" ||
        item.character === "Sanrio Friends";
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesReady = !readyOnly || item.readyToShip;

      let matchesPrice = true;
      if (priceFilter === "under400") matchesPrice = item.price < 400;
      if (priceFilter === "400to600")
        matchesPrice = item.price >= 400 && item.price <= 600;
      if (priceFilter === "above600") matchesPrice = item.price > 600;

      return (
        matchesSearch &&
        matchesCharacter &&
        matchesCategory &&
        matchesReady &&
        matchesPrice
      );
    }).sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      return a.bestsellerRank - b.bestsellerRank;
    });
  }, [
    searchQuery,
    selectedCharacter,
    selectedCategory,
    priceFilter,
    readyOnly,
    sortBy,
  ]);

  const isFeaturedSlot = (index) => {
    if (gridMode === "grid2") return true;
    if (gridMode === "grid4") return false;
    return index === 4 || index === 5;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF3E0]">
      <AnnouncementBar />
      <HeroBanner
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      <CharacterSlider
        selectedCharacter={selectedCharacter}
        setSelectedCharacter={setSelectedCharacter}
      />

      <main className="flex-1">
        <FilterBar
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          priceFilter={priceFilter}
          setPriceFilter={setPriceFilter}
          readyOnly={readyOnly}
          setReadyOnly={setReadyOnly}
          sortBy={sortBy}
          setSortBy={setSortBy}
          gridMode={gridMode}
          setGridMode={setGridMode}
          itemCount={filteredProducts.length}
        />

        <section className="max-w-6xl mx-auto px-4 md:px-6 pb-12">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <p className="font-serif text-xl font-bold text-[#3B2314]">
                No pastries matched your filters
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCharacter("All");
                  setSelectedCategory("All");
                  setPriceFilter("all");
                  setReadyOnly(false);
                }}
                className="mt-4 px-5 py-2 rounded-full bg-[#FDE678] border border-[#3B2314] text-xs font-bold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-8">
              {filteredProducts.map((product, idx) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  isLarge={isFeaturedSlot(idx)}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />
      <CartDrawer />
    </div>
  );
}