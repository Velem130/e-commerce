import React from 'react';
import { useLocation } from 'react-router-dom';


const ProductDetail = () => {
  const { state } = useLocation();
  const product = state?.product;

  if (!product) return <p>Product not found</p>;

  return (
    <div className="p-4">
 
      <img
        src={product.image}
        alt={product.name}
        className="w-full max-w-md mx-auto rounded-lg shadow-lg mb-4"
      />
      <h2 className="text-2xl font-semibold">{product.name}</h2>
      <p className="text-xl font-bold mt-2">Price: R{product.price}</p>
      <p className="mt-4 text-gray-700">
        This is a detailed description for {product.name}. You can add any extra
        information like fabric, size, color options, or customer reviews here.
      </p>
    </div>
  );
};

export default ProductDetail;

