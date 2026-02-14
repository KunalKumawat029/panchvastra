import { useNavigate } from "react-router-dom";

function CategorySection() {
  const navigate = useNavigate();

  const categories = [
    {
      name: "Regular",
      image:
        "https://images.unsplash.com/photo-1503341504253-dff4815485f1",
      link: "/?category=regular",
    },
    {
      name: "Oversized",
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
      link: "/?category=oversized",
    },
    {
      name: "Polo",
      image:
        "https://images.unsplash.com/photo-1520975922284-8b456906c813",
      link: "/?category=polo",
    },
  ];

  return (
    <div className="max-w-[1200px] mx-auto px-6 mt-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        {categories.map((category, index) => (
          <div
            key={index}
            onClick={() => navigate(category.link)}
            className="relative group cursor-pointer overflow-hidden rounded-2xl"
          >
            {/* Image */}
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-110"
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition duration-300"></div>

            {/* Text */}
            <div className="absolute bottom-8 left-8 text-white">
              <h2 className="text-3xl font-bold tracking-wide">
                {category.name}
              </h2>
              <p className="mt-2 text-sm opacity-90">
                Shop Now →
              </p>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}

export default CategorySection;
