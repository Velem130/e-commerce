import React from "react";

const Pay = () => {
  return (
    <div className="p-8 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-center">Payment Details</h1>

      <form className="bg-white p-6 rounded-lg shadow-md space-y-4">
        {/* Cardholder Name */}
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="cardName">
            Cardholder Name
          </label>
          <input
            type="text"
            id="cardName"
            name="cardName"
            placeholder="John Doe"
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-500"
            required
          />
        </div>

        {/* Card Number */}
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="cardNumber">
            Card Number
          </label>
          <input
            type="text"
            id="cardNumber"
            name="cardNumber"
            placeholder="1234 5678 9012 3456"
            maxLength={19}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-500"
            required
          />
        </div>

        {/* Expiry + CVV */}
        <div className="flex space-x-4">
          {/* Expiry */}
          <div className="w-1/2">
            <label className="block text-sm font-medium mb-1" htmlFor="expiry">
              Expiry (MM/YY)
            </label>
            <input
              type="text"
              id="expiry"
              name="expiry"
              placeholder="09/25"
              maxLength={5}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-500"
              required
            />
          </div>

          {/* CVV */}
          <div className="w-1/2">
            <label className="block text-sm font-medium mb-1" htmlFor="cvv">
              CVV
            </label>
            <input
              type="password"
              id="cvv"
              name="cvv"
              placeholder="123"
              maxLength={4}
              className="w-full border rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-500"
              required
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-black text-white font-semibold py-2 rounded hover:bg-gray-800 transition"
        >
          Pay Now
        </button>
      </form>
    </div>
  );
};

export default Pay;

