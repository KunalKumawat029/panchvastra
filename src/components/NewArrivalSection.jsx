import { products } from "../data/products";
import ProductCard from "./ProductCard";
import { useNavigate } from "react-router-dom";

function NewArrivalSection() {
  const navigate = useNavigate();

  // Show only first 3 products
  const previewProducts = products.slice(0, 3);

  return (
    <div className="max-w-[1400px] mx-auto px-6 mt-24">

      {/* Section Header */}
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl font-bold">
          All Products
        </h2>

        <button
          onClick={() => navigate("/products")}
          className="text-sm font-medium border-b border-black hover:text-gray-600 transition"
        >
          View All
        </button>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {previewProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

    </div>
  );
}

export default NewArrivalSection;
