"use client";

import { useCart } from "@/context/CartContext";
import { useState } from "react";
import { Header } from "@/components/header";
import { useRouter } from "next/navigation";

export default function CarritoPage() {
  const {
    cart,
    clearCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();
  const router = useRouter();
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);

  const total = cart
    .reduce((acc, item) => {
      const price = parseFloat(item.price.replace("S/", "").replace(",", "."));
      return acc + (isNaN(price) ? 0 : price * (item.quantity || 1));
    }, 0)
    .toFixed(2);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="flex flex-col justify-center items-center text-center pt-28 pb-20 container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">🛒 Tu Carrito</h1>

        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center bg-white p-8 rounded-xl shadow-md max-w-md w-full">
            <p className="text-gray-600 text-lg mb-6">Tu carrito está vacío.</p>
            <button
              onClick={() => {
                router.push("/");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="px-6 py-3 bg-pink-600 hover:bg-pink-700 text-white font-semibold rounded-lg transition-all"
            >
              Volver al inicio
            </button>
          </div>
        ) : (
          <div className="max-w-2xl bg-white p-6 rounded-xl shadow">
            <ul>
              {cart.map((item, i) => (
                <li
                  key={i}
                  className="flex justify-between items-center border-b py-3"
                >
                  <div className="text-left">
                    <div className="font-semibold">{item.name}</div>
                    <div className="text-sm text-gray-500">
                      {item.description}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => decreaseQuantity(i)}
                      className="px-2 bg-gray-200 rounded hover:bg-gray-300"
                    >
                      -
                    </button>
                    <span className="font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => increaseQuantity(i)}
                      className="px-2 bg-gray-200 rounded hover:bg-gray-300"
                    >
                      +
                    </button>
                    <div className="font-semibold">S/ {item.price}</div>
                    <button
                      onClick={() => removeFromCart(i)}
                      className="text-sm text-red-500 hover:underline"
                    >
                      Eliminar
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex justify-between items-center mt-6 font-bold text-lg text-pink-800">
              <span>Total:</span>
              <span>S/ {total}</span>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                onClick={clearCart}
                className="w-full bg-gray-200 hover:bg-gray-300 py-3 rounded"
              >
                Vaciar carrito
              </button>
              <button
                onClick={() => setShowPaymentOptions(true)}
                className="w-full bg-pink-600 hover:bg-pink-700 text-white py-3 rounded"
              >
                Pagar ahora
              </button>
            </div>

            {showPaymentOptions && (
              <div className="mt-8 bg-gray-100 p-6 rounded-lg">
                <h2 className="font-bold mb-4">Elige tu método de pago</h2>
                <div className="flex flex-col gap-3">
                  <button className="bg-green-500 text-white py-2 rounded hover:bg-blue-600">
                    💳 Tarjeta
                  </button>
                  <button className="bg-purple-500 text-white py-2 rounded hover:bg-green-600">
                    📱 Yape
                  </button>
                  <button className="bg-blue-500 text-white py-2 rounded hover:bg-purple-600">
                    💸 Plin
                  </button>
                  <button
                    onClick={() => setShowPaymentOptions(false)}
                    className="mt-3 text-sm text-gray-600 underline"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            )}

            <div className="mt-8 text-center">
              <button
                onClick={() => {
                  router.push("/");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="text-pink-600 hover:text-pink-800 underline text-sm"
              >
                ← Volver al inicio
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
