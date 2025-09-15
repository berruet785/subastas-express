import React, { useState } from "react";
import CountdownTimer from "./CountdownTimer";
import PaymentOptions from "./PaymentOptions";

export default function AuctionCard({ product }) {
  const [price, setPrice] = useState(product.basePrice);
  const [ended, setEnded] = useState(false);

  const handleBid = () => {
    if (!ended) setPrice(price + 10);
  };

  const handleBuyNow = () => {
    setPrice("Vendido 🎉");
    setEnded(true);
  };

  return (
    <div className="bg-white shadow-md rounded-2xl p-4 flex flex-col items-center hover:shadow-xl transition">
      <img src={product.image} alt={product.name} className="w-40 h-40 object-cover mb-4 rounded-lg" />
      <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
      <p className="text-lg font-bold text-indigo-600 mb-2">💰 {price}</p>
      <CountdownTimer endTime={product.endTime} />
      <div className="flex gap-3 mt-4">
        <button
          onClick={handleBid}
          disabled={ended}
          className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:bg-gray-400"
        >
          Ofertar +10
        </button>
        <button
          onClick={handleBuyNow}
          disabled={ended}
          className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 disabled:bg-gray-400"
        >
          Comprar ahora
        </button>
      </div>
      {ended && typeof price === "number" && <PaymentOptions price={price} />}
    </div>
  );
}
