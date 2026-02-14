import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

function ProductsPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-6 py-20">

      <h1 className="text-4xl font-bold mb-12">
        All Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

    </div>
  );
}

export default ProductsPage;
