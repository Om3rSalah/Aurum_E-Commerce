import React from 'react';

export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col animate-pulse">
      {/* Product Image Placeholder */}
      <div className="w-full aspect-[3/3.6] bg-gray-200 rounded-2xl mb-3.5" />

      {/* Category & Rating Row */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="h-3 bg-gray-200 rounded w-28" />
        <div className="h-3 bg-gray-200 rounded w-10" />
      </div>

      {/* Product Title (1-2 lines) */}
      <div className="space-y-1.5 mb-2">
        <div className="h-4 bg-gray-200 rounded w-11/12" />
        <div className="h-4 bg-gray-200 rounded w-2/3" />
      </div>

      {/* Short Description (2 lines) */}
      <div className="space-y-1.5 mb-4">
        <div className="h-3 bg-gray-100 rounded w-full" />
        <div className="h-3 bg-gray-100 rounded w-4/5" />
      </div>

      {/* Price & "+ Add" Button Row */}
      <div className="mt-auto flex items-center justify-between pt-1">
        <div className="h-5 bg-gray-200 rounded w-16" />
        <div className="h-7 bg-gray-200 rounded-lg w-14" />
      </div>
    </div>
  );
}

export default function ProductGridSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
}