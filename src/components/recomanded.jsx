import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

// Original 5 products
const baseProducts = [
  { id: 1, name: "Casual Leopard Print Bodysuit", price: 84, image: "/recommended/fashion1.jpg" },
  { id: 2, name: "Casual Zebra Print Bodysuit", price: 89, image: "/recommended/fashion2.jpg" },
  { id: 3, name: "Marble Gradient Print Top", price: 105, image: "/recommended/fashion3.webp" },
  { id: 4, name: "Summer Solid Tank Tops (3 Pack)", price: 161, image: "/recommended/fashion4.png" },
  { id: 5, name: "Versatile Graphic Print Bodysuit", price: 91, image: "/recommended/fashion5.jpg" },
];

// Repeat baseProducts 4 times with unique IDs
const products = Array.from({ length: 8 }, (_, i) =>
  baseProducts.map(product => ({
    ...product,
    id: product.id + i * baseProducts.length, // ensure unique IDs
  }))
).flat();

const Recommended = () => {
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  return (
    <div className="px-4 py-8">
      <h2 className="text-2xl font-semibold text-center mb-6">Recommend</h2>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {products.map(product => (
          <div key={product.id} className="border rounded-lg p-2 shadow-sm hover:shadow-md transition-shadow duration-200">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover rounded-md cursor-pointer"
              onClick={() => navigate(`/product/${product.id}`, { state: { product } })}
            />
            <p className="text-sm mt-2 mb-1 font-medium">{product.name}</p>
            <div className="flex items-center justify-between">
              <span className="font-bold text-gray-800">R{product.price}</span>
              <button
                onClick={() => addToCart(product)}
                className="bg-black text-white p-1 rounded-full hover:bg-gray-800"
              >
                🛒
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Recommended;
