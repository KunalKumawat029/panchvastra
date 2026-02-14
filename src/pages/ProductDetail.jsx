import { useParams } from "react-router-dom";
import { products } from "../data/products";
import { useState } from "react";
import { Star } from "lucide-react";

function ProductDetail() {
    const { id } = useParams();
    const product = products.find((p) => p.id === parseInt(id));
    const [showSizeChart, setShowSizeChart] = useState(false);
    const [unit, setUnit] = useState("inches");

    const [selectedSize, setSelectedSize] = useState("");
    const [selectedColor, setSelectedColor] = useState("");

    if (!product) return <h2>Product Not Found</h2>;

    const whatsappNumber = "919876543210";

    const handleWhatsApp = () => {
        const message = `Hi, I want to order ${product.name} in size ${selectedSize}`;
        window.open(
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
        );
    };

    return (
        <div className="max-w-[1400px] mx-auto px-6 py-16">

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                {/* LEFT - Image */}
                <div>
                    <div className="w-full h-[600px] bg-gray-100 rounded-xl overflow-hidden">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                {/* RIGHT - Details */}
                <div>

                    {/* Title */}
                    <h1 className="text-3xl font-bold mb-4">
                        {product.name}
                    </h1>

                    {/* Price */}
                    <p className="text-2xl font-semibold mb-6">
                        ₹{product.price}
                    </p>

                    {/* Description */}
                    <p className="text-gray-600 mb-6">
                        {product.description}
                    </p>

                    {/* Fabric */}
                    <p className="mb-6 text-sm text-gray-500">
                        Fabric: {product.fabric}
                    </p>

                    {/* Size Selection */}
                    <div className="mb-6">

  {/* Top Row */}
  <div className="flex justify-between items-center mb-3">
    <h3 className="font-medium">Select Size</h3>

    <button
      onClick={() => setShowSizeChart(true)}
      className="text-sm underline text-gray-600 hover:text-black"
    >
      Size Chart
    </button>
  </div>

  {/* Size Buttons */}
  <div className="flex gap-3">
    {product.sizes.map((size) => (
      <button
        key={size}
        onClick={() => setSelectedSize(size)}
        className={`px-4 py-2 border rounded-md text-sm ${
          selectedSize === size
            ? "bg-black text-white"
            : "hover:border-black"
        }`}
      >
        {size}
      </button>
    ))}
  </div>

</div>

                    {showSizeChart && (
                        <div className="fixed inset-0 z-50 flex justify-end bg-black/40">

                            {/* Panel */}
                            <div className="w-full sm:w-[500px] bg-white h-full p-6 overflow-y-auto">

                                {/* Close */}
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="text-xl font-semibold">Size Chart</h2>
                                    <button
                                        onClick={() => setShowSizeChart(false)}
                                        className="text-gray-500 hover:text-black"
                                    >
                                        ✕
                                    </button>
                                </div>

                                {/* Tabs */}
                                <div className="flex gap-8 border-b mb-6">
                                    <button
                                        onClick={() => setUnit("inches")}
                                        className={`pb-2 ${unit === "inches"
                                                ? "border-b-2 border-black font-medium"
                                                : "text-gray-500"
                                            }`}
                                    >
                                        Size in Inches
                                    </button>

                                    <button
                                        onClick={() => setUnit("cm")}
                                        className={`pb-2 ${unit === "cm"
                                                ? "border-b-2 border-black font-medium"
                                                : "text-gray-500"
                                            }`}
                                    >
                                        Size in CM
                                    </button>
                                </div>

                                {/* Table */}
                                <table className="w-full text-sm text-left border-collapse">
                                    <thead>
                                        <tr className="border-b">
                                            <th className="py-3">Size</th>
                                            <th>Chest</th>
                                            <th>Shoulder</th>
                                            <th>Length</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {[
                                            { size: "XS", chest: 36, shoulder: 19.75, length: 29 },
                                            { size: "S", chest: 38, shoulder: 20.5, length: 29 },
                                            { size: "M", chest: 40, shoulder: 21.25, length: 29.5 },
                                            { size: "L", chest: 42, shoulder: 22, length: 29.5 },
                                            { size: "XL", chest: 44, shoulder: 22.75, length: 30 },
                                            { size: "XXL", chest: 46, shoulder: 23.75, length: 30 },
                                            { size: "XXXL", chest: 48, shoulder: 24.75, length: 30.5 },
                                        ].map((row, index) => {
                                            const convert = (val) =>
                                                unit === "cm"
                                                    ? (val * 2.54).toFixed(1)
                                                    : val;

                                            return (
                                                <tr key={index} className="border-b">
                                                    <td className="py-3">{row.size}</td>
                                                    <td>{convert(row.chest)}</td>
                                                    <td>{convert(row.shoulder)}</td>
                                                    <td>{convert(row.length)}</td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>

                            </div>
                        </div>
                    )}


                    {/* Color Selection */}
                    <div className="mb-6">
                        <h3 className="font-medium mb-3">Available Colors</h3>
                        <div className="flex gap-3">
                            {product.colors.map((color) => (
                                <button
                                    key={color}
                                    onClick={() => setSelectedColor(color)}
                                    className={`w-8 h-8 rounded-full border-2 ${selectedColor === color
                                            ? "border-black"
                                            : "border-gray-300"
                                        }`}
                                    style={{ backgroundColor: color }}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-4">
                        <button className="px-8 py-3 bg-black text-white rounded-md hover:bg-gray-800 transition">
                            Add to Cart
                        </button>

                        <button
                            onClick={handleWhatsApp}
                            className="px-8 py-3 border border-black rounded-md hover:bg-black hover:text-white transition"
                        >
                            Order on WhatsApp
                        </button>
                    </div>

                    {/* Extra Info */}
                    <div className="mt-10 border-t pt-6 text-sm text-gray-600 space-y-2">
                        <p>✔ Free Shipping</p>
                        <p>✔ 7 Day Easy Return</p>
                        <p>✔ Cash on Delivery Available</p>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default ProductDetail;
