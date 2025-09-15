import React, { useState } from "react";

export default function PaymentOptions({ price }) {
  const [selected, setSelected] = useState("mercadopago");

  const handlePayment = () => {
    if (selected === "mercadopago") {
      alert(`Simulando pago de $${price} con Mercado Pago 🚀`);
    } else {
      alert(`Simulando pago en efectivo / retiro en persona 💵`);
    }
  };

  return (
    <div className="mt-4">
      <h3 className="font-semibold mb-2">Seleccioná método de pago:</h3>
      <div className="flex flex-col gap-2">
        <label className="flex items-center gap-2">
          <input
            type="radio"
            name="payment"
            value="mercadopago"
            checked={selected === "mercadopago"}
            onChange={() => setSelected("mercadopago")}
          />
          Mercado Pago
        </label>
        <label className="flex items-center gap-2">
          <input
            type="radio"
            name="payment"
            value="efectivo"
            checked={selected === "efectivo"}
            onChange={() => setSelected("efectivo")}
          />
          Efectivo / Retiro en persona
        </label>
      </div>
      <button
        onClick={handlePayment}
        className="mt-3 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
      >
        Pagar
      </button>
    </div>
  );
}
