import React from "react";
import products from "./data/products";
import AuctionCard from "./components/AuctionCard";

export default function App() {
  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-4xl font-bold text-center mb-10 text-indigo-600">
        🚀 Subasta Express
      </h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <AuctionCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
