import React from 'react';

export function OrderItemRowSkeleton() {
  return (
    <div className="flex items-center justify-between gap-3 py-1 animate-pulse">
      <div className="flex items-center gap-3 min-w-0 flex-1">
        {/* نفس مقاس الصورة w-15 h-18 */}
        <div className="w-15 h-18 rounded-lg bg-gray-200 shrink-0" />

        <div className="space-y-1.5 flex-1 min-w-0">
          {/* يطابق text-base leading-tight */}
          <div className="h-5 bg-gray-200 rounded w-4/5 max-w-xs" />
          {/* يطابق text-[12px] */}
          <div className="h-3.5 bg-gray-100 rounded w-36" />
        </div>
        
      </div>

      {/* يطابق text-base للسعر */}
      <div className="h-5 bg-gray-200 rounded w-16 shrink-0" />
    </div>
  );
}

export default function OrderItemsSkeleton({ count = 2 }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, index) => (
        <OrderItemRowSkeleton key={index} />
      ))}
    </div>
  );
}