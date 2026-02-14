import { useState } from "react";
import { products } from "../data/products";
import ProductCard from "./ProductCard";

function ProductTabs() {
  const [activeTab, setActiveTab] = useState("new");
  const [showAll, setShowAll] = useState(false);

  const filteredProducts =
    activeTab === "new"
      ? products.filter((p) => p.type === "new")
      : products.filter((p) => p.type === "best");

  // If not showAll, only show first 3
  const displayedProducts = showAll
    ? filteredProducts
    : filteredProducts.slice(0, 3);

  return (
    <div className="max-w-[1200px] mx-auto px-6 mt-24">

      {/* Tabs */}
      <div className="flex justify-center gap-12 mb-12">
        <button
          onClick={() => {
            setActiveTab("new");
            setShowAll(false);
          }}
          className={`text-lg font-semibold relative pb-2 ${
            activeTab === "new"
              ? "text-black"
              : "text-gray-400 hover:text-black"
          }`}
        >
          New Arrival
          {activeTab === "new" && (
            <span className="absolute left-0 bottom-0 w-full h-[2px] bg-black"></span>
          )}
        </button>

        <button
          onClick={() => {
            setActiveTab("best");
            setShowAll(false);
          }}
          className={`text-lg font-semibold relative pb-2 ${
            activeTab === "best"
              ? "text-black"
              : "text-gray-400 hover:text-black"
          }`}
        >
          Best Seller
          {activeTab === "best" && (
            <span className="absolute left-0 bottom-0 w-full h-[2px] bg-black"></span>
          )}
        </button>
      </div>

      {/* Product Grid - 3 per row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {displayedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* View All Button */}
      {!showAll && filteredProducts.length > 3 && (
        <div className="flex justify-center mt-10">
          <button
            onClick={() => setShowAll(true)}
            className="px-8 py-3 border border-black rounded-full text-sm font-medium hover:bg-black hover:text-white transition"
          >
            View All
          </button>
        </div>
      )}
    </div>
  );
}

export default ProductTabs;
