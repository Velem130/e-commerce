import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import PayPalButton from '../components/PayPalButton'; // Import PayPalButton component

const Cart = () => {
  const { cartItems, removeFromCart } = useContext(CartContext);

  const total = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <>
      <div className="p-4 md:flex gap-10">
        {/* Left side: Cart items */}
        <div className="md:w-2/3">
          <h2 className="text-2xl font-semibold mb-4">Your Cart</h2>
          {cartItems.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <div>
              {cartItems.map((item, index) => (
                <div key={index} className="flex items-center mb-4 border-b pb-2">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded"
                  />
                  <div className="ml-4">
                    <p className="font-medium">{item.name}</p>
                    <p className="text-gray-600">R{item.price}</p>
                  </div>
                  <button
                    className="ml-auto text-red-500 font-semibold"
                    onClick={() => removeFromCart(index)}
                  >
                    Remove
                  </button>
                </div>
              ))}

              <div className="mt-6 font-bold text-lg">Total: R{total}</div>
            </div>
          )}
        </div>

        {/* Right side: Checkout summary */}
        <div className="md:w-1/3 mt-8 md:mt-0 bg-gray-100 p-4 rounded shadow">
          <h3 className="text-lg font-semibold mb-4">Order Summary</h3>
          <p className="mb-2">Estimated Price: <strong>R{total}</strong></p>

          {/* Integrate PayPal button here */}
          {cartItems.length > 0 && <PayPalButton amount={total} />}

          {/* Payment methods image */}
          <div className="mt-4 p-4">
            <img src="/weaccept.png" alt="We Accept" className="w-full" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Cart;


