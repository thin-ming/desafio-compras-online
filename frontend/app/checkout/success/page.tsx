"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get("orderNumber") || "000000";

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 flex flex-col items-center gap-8">
      <CheckCircle2 className="w-20 h-20 text-green-600" />
      <h1 className="text-3xl font-semibold text-gray-800 text-center">
        Compra realizada com sucesso!
      </h1>
      <p className="text-gray-600 text-center">
        Obrigado pela sua compra. Seu pedido foi registrado com sucesso.
      </p>

      <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-md flex flex-col gap-4">
        <h2 className="text-xl font-medium text-gray-700">Número do pedido:</h2>
        <span className="text-2xl font-bold text-gray-800">{orderNumber}</span>
      </div>

      <Link
        href="/"
        className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
      >
        Voltar à loja
      </Link>
    </div>
  );
}