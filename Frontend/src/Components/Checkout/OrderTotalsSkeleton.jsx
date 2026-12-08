import React from 'react';

export default function OrderTotalsSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      {/* صفوف الحسابات: تطابق text-sm و pt-4 */}
      <div className="space-y-2 border-t border-gray-100 pt-4">
        <div className="flex justify-between items-center h-5">
          <div className="h-4 bg-gray-200 rounded w-16" />
          <div className="h-4 bg-gray-200 rounded w-16" />
        </div>

        <div className="flex justify-between items-center h-5">
          <div className="h-4 bg-gray-200 rounded w-16" />
          <div className="h-4 bg-gray-200 rounded w-10" />
        </div>

        <div className="flex justify-between items-center h-5">
          <div className="h-4 bg-gray-200 rounded w-40" />
          <div className="h-4 bg-gray-200 rounded w-14" />
        </div>
      </div>

      {/* الإجمالي: يطابق text-xl و text-[14px] و text-4xl */}
      <div className="border-t border-gray-300 pt-4 flex justify-between items-center gap-4">
        <div className="space-y-1.5">
          {/* يطابق text-xl */}
          <div className="h-7 bg-gray-200 rounded w-24" />
          {/* يطابق text-[14px] */}
          <div className="h-4 bg-gray-100 rounded w-52" />
        </div>

        {/* يطابق text-4xl */}
        <div className="h-9 bg-gray-200 rounded w-28 shrink-0" />
      </div>
    </div>
  );
}