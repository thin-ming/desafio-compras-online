"use client";

import Image from "next/image";
import { Product } from "@/app/types/product";
import { ShoppingCart } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { toast } from "sonner";

export default function ProductCard(product: Product) {
  const cartContext = useCart();
  const { addToCart } = cartContext || { addToCart: () => { } };

  return (
    <div key={product.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition duration-300 overflow-hidden flex flex-col">

      <div className="relative w-full h-56 bg-gray-200">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain p-4 hover:scale-105 transition duration-300"
        />
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h2 className="text-lg font-semibold text-gray-800 line-clamp-2" title={product.name}>
          {product.name}
        </h2>

        <p className="text-sm text-gray-500 mt-2 line-clamp-3" title={product.description}>
          {product.description}
        </p>

        <div className="flex-1" />

        <span className="text-xl font-bold text-green-600 mt-4">
          R$ {product.price.toFixed(2)}
        </span>

        <div className="mt-4 flex gap-2">

          <button
            className="flex-1 bg-blue-100 text-blue-700 text-sm py-2 rounded-lg hover:bg-blue-200 transition flex items-center justify-center gap-2 cursor-pointer"
            onClick={() => {
              addToCart({ ...product, quantity: 1 })
              toast.success(`${product.name} adicionado ao carrinho!`);
            }
            }
          >
            <ShoppingCart className="w-5 h-5" />
            Carrinho
          </button>

          <button
            className="flex-1 bg-blue-600 text-white text-sm py-2 rounded-lg hover:bg-blue-700 transition cursor-pointer"
          >
            Comprar
          </button>
        </div>
      </div>
    </div>
  )
}