"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { useCart } from "../context/CartContext";
import { Plus, Minus, Trash2, ShoppingCart } from "lucide-react";
import { postOrders } from "../services/api";

export default function CheckoutPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    paymentType: "Pix",
  });

  const router = useRouter();

  const context = useCart();
  if (!context) {
    return <div>Loading...</div>;
  }
  const { cart, increaseQuantity, decreaseQuantity, removeFromCart } = context;

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const isFormValid =
    form.name.trim() !== "" && form.email.trim() !== "" && form.address.trim() !== "";

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit() {
    const payload = {
      ...form,
      items: cart.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
        price: item.price,
      })),
    };

    try {
      const result = await postOrders(payload);
      router.push(`/checkout/success?orderNumber=${result.id}`);
      } catch (error) {
        console.error("Erro ao enviar o pedido:", error);
        toast.error("Erro ao enviar o pedido");
      }
    }

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-gray-500 gap-2">
        <ShoppingCart className="w-12 h-12 text-gray-400" />
        <p className="text-base">Seu carrinho está vazio</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
      <div className="flex-1 flex flex-col gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-lg flex flex-col gap-4">
          <h2 className="text-xl font-normal text-gray-700">Dados para entrega</h2>
          <input
            name="name"
            placeholder="Nome completo"
            className="border border-gray-300 p-3 rounded-lg text-gray-700 text-base"
            onChange={handleChange}
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            className="border border-gray-300 p-3 rounded-lg text-gray-700 text-base"
            onChange={handleChange}
          />
          <input
            name="address"
            placeholder="Endereço completo"
            className="border border-gray-300 p-3 rounded-lg text-gray-700 text-base"
            onChange={handleChange}
          />
          <select
            name="paymentType"
            className="border border-gray-300 p-3 rounded-lg text-gray-700 text-base"
            onChange={handleChange}
            value={form.paymentType}
          >
            <option value="Pix">Pix</option>
            <option value="Cartão">Cartão</option>
            <option value="Boleto">Boleto</option>
          </select>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg flex flex-col gap-3">
          <h2 className="text-xl font-normal text-gray-700 mb-4">Itens do carrinho</h2>

          <div className="flex flex-col gap-3">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center border-b border-gray-200 pb-3"
              >
                <div>
                  <p className="text-base font-normal text-gray-700">{item.name}</p>
                  <p className="text-sm text-gray-500">R$ {item.price.toFixed(2)}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => decreaseQuantity(item.id)}
                    className="bg-gray-100 hover:bg-gray-200 p-2 rounded transition"
                  >
                    <Minus className="w-5 h-5 text-gray-700" />
                  </button>

                  <span className="px-2 text-gray-700">{item.quantity}</span>

                  <button
                    onClick={() => increaseQuantity(item.id)}
                    className="bg-gray-100 hover:bg-gray-200 p-2 rounded transition"
                  >
                    <Plus className="w-5 h-5 text-gray-700" />
                  </button>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="ml-4 bg-red-100 hover:bg-red-200 p-2 rounded transition"
                  >
                    <Trash2 className="w-5 h-5 text-red-600" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-shrink-0 w-full md:w-auto">
        <div className="sticky top-8 bg-white p-4 rounded-2xl shadow-lg flex flex-col gap-4 w-full top-[80px] md:top-[100px]">
          <h2 className="text-lg font-normal text-gray-700">Resumo do pedido</h2>

          <div className="flex justify-between items-center gap-[30px]">
            <span className="text-base font-normal text-gray-700">Total</span>
            <span className="text-2xl font-bold text-green-600">R$ {total.toFixed(2)}</span>
          </div>

          <button
            onClick={handleSubmit}
            disabled={!isFormValid}
            className={`mt-4 py-3 rounded-lg text-base transition w-full ${
              isFormValid
                ? "bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
                : "bg-blue-300 text-white cursor-not-allowed"
            }`}
          >
            Finalizar compra
          </button>
        </div>
      </div>

    </div>
  );
}