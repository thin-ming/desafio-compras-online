"use client";

import Link from "next/link";
import { ShoppingCartIcon } from "lucide-react";

import { useCart } from "../../context/CartContext";

export default function Header() {
  const cartContext = useCart();
  const { totalItems } = cartContext || { totalItems: 0 };

  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row md:items-center md:justify-between">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-6">
            <Link href="/" className="text-lg sm:text-xl font-bold text-gray-800">
              Compras online
            </Link>
          </div>

          <Link href="/checkout" className="relative flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 transition">
            <ShoppingCartIcon className="w-6 h-6 text-gray-700" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] min-w-[18px] h-[18px] px-1 flex items-center justify-center rounded-full font-semibold">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  )
}