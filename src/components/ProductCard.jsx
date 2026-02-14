import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`}>
      <div className="w-full group cursor-pointer">

        <div className="w-full h-[420px] overflow-hidden rounded-xl bg-gray-100">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className="mt-4">
          <h3 className="text-base font-medium">{product.name}</h3>
          <p className="mt-1 font-semibold">₹{product.price}</p>
        </div>

      </div>
    </Link>
  );
}

export default ProductCard;
