import React from "react";
import { Link } from "react-router-dom";

const categories = [
  { name: "Dresses", image: "women1.jpg", route: "/women" },
  { name: "Tops, Blouses & Tee", image: "women2.jpg", route: "/women" },
  { name: "Knitwear", image: "women3.jpg", route: "/women" },
  { name: "Sweatshirts", image: "women4.jpg", route: "/curve" },
  { name: "Outwear", image: "women5.jpg", route: "/curve" },
  { name: "Denim", image: "women6.webp", route: "/women" },
  { name: "Bottoms", image: "women7.webp", route: "/women" },
  { name: "Underwear & Sleepwear", image: "women8.jpg", route: "/women" },
  { name: "Bags", image: "women9.jpg", route: "/beauty" },
  { name: "Jewelry & Watches", image: "women10.jpg", route: "/men" },
  { name: "Shoes", image: "women11.jpg", route: "/shoes" },
  { name: "Accessories", image: "women12.jpg", route: "/beauty" },
  { name: "Home & Living", image: "women13.jpg", route: "/living" },
  { name: "Beauty & Health", image: "women14.jpg", route: "/beauty" },
];

const Hero = () => {
  return (
    <div>
      {/* Top Hero Image */}
      <div
        className="w-full h-64 lg:h-[32rem] sm:h-80 md:h-96 bg-cover bg-center"
        style={{ backgroundImage: `url('/herobg1.jpg')` }}
      ></div>

      {/* Categories */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-6 px-4 sm:px-8 md:px-16 py-10 bg-gray-50">
        {categories.map((category, idx) => (
          <Link
            to={category.route}
            key={idx}
            className="flex flex-col items-center text-center cursor-pointer hover:text-blue-600"
          >
            <img
              src={`/products/${category.image}`}
              alt={category.name}
              className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full object-cover mb-2 shadow"
            />
            <span className="text-xs sm:text-sm md:text-base font-medium">
              {category.name}
            </span>
          </Link>
        ))}
      </div>

      {/* Bottom Hero Image */}
      <div
        className="w-full h-64 sm:h-80 md:h-96 bg-cover bg-center"
        style={{ backgroundImage: `url('/herobg2.gif')` }}
      ></div>
    </div>
  );
};

export default Hero;

