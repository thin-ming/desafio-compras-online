"use client";

export default function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col animate-pulse">
      <div className="relative w-full h-56 bg-gray-200" />
      <div className="p-4 flex flex-col flex-1">
        <div className="h-5 bg-gray-300 rounded w-3/4 mb-2" />
        <div className="h-5 bg-gray-300 rounded w-1/2 mb-3" />

        <div className="h-4 bg-gray-300 rounded w-full mb-1" />
        <div className="h-4 bg-gray-300 rounded w-5/6 mb-1" />
        <div className="h-4 bg-gray-300 rounded w-2/3 mb-3" />

        <div className="flex-1" />

        <div className="h-6 bg-gray-300 rounded w-1/3 mt-4 mb-4" />

        <div className="mt-4 flex gap-2">
          <div className="flex-1 h-10 bg-gray-300 rounded-lg" />
          <div className="flex-1 h-10 bg-gray-300 rounded-lg" />
        </div>
      </div>
    </div>
  );
}