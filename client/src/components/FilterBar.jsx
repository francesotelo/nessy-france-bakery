import { ChevronDown, LayoutGrid, Grid2X2, Columns2 } from "lucide-react";

export default function FilterBar({
  selectedCategory,
  setSelectedCategory,
  priceFilter,
  setPriceFilter,
  readyOnly,
  setReadyOnly,
  sortBy,
  setSortBy,
  gridMode,
  setGridMode,
  itemCount,
}) {
  const categories = [
    "All",
    "Pastries & Cakes",
    "Cookies & Tarts",
    "Drinks & Treats",
    "Gift Boxes",
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 pt-7 pb-5 flex flex-wrap items-center justify-between gap-4 text-xs text-[#3B2314]">
      <div className="flex flex-wrap items-center gap-4">
        <div className="relative flex items-center">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="appearance-none bg-transparent pr-5 py-1 font-medium cursor-pointer focus:outline-none"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === "All" ? "Category" : cat}
              </option>
            ))}
          </select>
          <ChevronDown className="w-3.5 h-3.5 pointer-events-none -ml-4 text-[#8C6D53]" />
        </div>

        <div className="relative flex items-center">
          <select
            value={priceFilter}
            onChange={(e) => setPriceFilter(e.target.value)}
            className="appearance-none bg-transparent pr-5 py-1 font-medium cursor-pointer focus:outline-none"
          >
            <option value="all">Price</option>
            <option value="under400">Under ₱400</option>
            <option value="400to600">₱400 – ₱600</option>
            <option value="above600">Above ₱600</option>
          </select>
          <ChevronDown className="w-3.5 h-3.5 pointer-events-none -ml-4 text-[#8C6D53]" />
        </div>

        <button
          onClick={() => setReadyOnly(!readyOnly)}
          className={`flex items-center gap-1.5 px-3 py-1 rounded-full transition font-medium ${
            readyOnly
              ? "bg-[#3B2314] text-[#FAF3E0]"
              : "hover:bg-[#3B2314]/5 text-[#3B2314]"
          }`}
        >
          <span>Fresh today</span>
          <ChevronDown className="w-3.5 h-3.5 opacity-70" />
        </button>
      </div>

      <div className="hidden md:flex items-center gap-2 text-[#8C6D53]">
        <button
          onClick={() => setGridMode("grid4")}
          title="4-Column Grid"
          className={`p-1.5 rounded transition ${
            gridMode === "grid4"
              ? "text-[#3B2314] bg-[#3B2314]/10"
              : "hover:text-[#3B2314]"
          }`}
        >
          <LayoutGrid className="w-4 h-4" />
        </button>
        <button
          onClick={() => setGridMode("editorial")}
          title="Editorial Mixed Grid"
          className={`p-1.5 rounded transition ${
            gridMode === "editorial"
              ? "text-[#3B2314] bg-[#3B2314]/10"
              : "hover:text-[#3B2314]"
          }`}
        >
          <Grid2X2 className="w-4 h-4" />
        </button>
        <button
          onClick={() => setGridMode("grid2")}
          title="2-Column Large Grid"
          className={`p-1.5 rounded transition ${
            gridMode === "grid2"
              ? "text-[#3B2314] bg-[#3B2314]/10"
              : "hover:text-[#3B2314]"
          }`}
        >
          <Columns2 className="w-4 h-4" />
        </button>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5">
          <span className="text-[#8C6D53]">Sort by:</span>
          <div className="relative flex items-center">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none bg-transparent pr-4 font-semibold cursor-pointer focus:outline-none"
            >
              <option value="bestselling">Best selling</option>
              <option value="price-asc">Price, low to high</option>
              <option value="price-desc">Price, high to low</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 pointer-events-none -ml-3.5" />
          </div>
        </div>

        <span className="text-[#8C6D53]">{itemCount} items</span>
      </div>
    </div>
  );
}