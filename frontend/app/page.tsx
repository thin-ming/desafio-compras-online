"use client";

import { useEffect, useState } from "react";
import { getProducts } from "./services/api";
import { Product } from "./types/product";
import ProductCard from "./components/ui/ProductCard";
import ProductCardSkeleton from "./components/ui/ProductCardSkeleton";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An unknown error occurred");
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <main className="flex-1 container mx-auto p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-10">
        {error && (
          <div className="col-span-full flex items-center justify-center">
            <p className="text-gray-600 text-lg">
              Erro ao carregar produtos. Tente novamente.
            </p>
          </div>
        )}
        {loading
          ? Array.from({ length: 8 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))
          : products.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
            />
          ))}
      </main>
    </div>
  );
}