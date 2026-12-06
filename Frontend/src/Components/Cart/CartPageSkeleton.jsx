export function CartPageSkeleton() {
  return (
    <div className="mx-auto w-full max-w-7xl animate-pulse px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb + Preview button */}
      <div className="mb-6 flex items-center justify-between">
        <div className="h-4 w-44 rounded bg-neutral-200/80" />
        <div className="h-9 w-36 rounded-xl bg-neutral-200/80" />
      </div>

      {/* Free Shipping Progress Banner */}
      <div className="mb-8 rounded-2xl border border-neutral-200/70 bg-white p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-6 w-28 rounded-full bg-neutral-200" />
            <div className="h-7 w-44 rounded bg-neutral-200" />
          </div>
          <div className="h-8 w-64 rounded-full bg-neutral-200" />
        </div>
        <div className="h-2.5 w-full rounded-full bg-neutral-200" />
        <div className="mt-3 flex justify-between">
          <div className="h-3.5 w-24 rounded bg-neutral-200" />
          <div className="h-3.5 w-48 rounded bg-neutral-200" />
          <div className="h-3.5 w-28 rounded bg-neutral-200" />
        </div>
      </div>

      {/* Main Content: Cart Table (Left) + Order Summary (Right) */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Column: Product Items */}
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-2xl border border-neutral-200/70 bg-white">
            {/* Table Header */}
            <div className="hidden grid-cols-12 gap-4 border-b border-neutral-200/70 px-6 py-4 sm:grid">
              <div className="col-span-6 h-3.5 w-28 rounded bg-neutral-200" />
              <div className="col-span-2 mx-auto h-3.5 w-16 rounded bg-neutral-200" />
              <div className="col-span-2 mx-auto h-3.5 w-16 rounded bg-neutral-200" />
              <div className="col-span-2 ms-auto h-3.5 w-16 rounded bg-neutral-200" />
            </div>

            {/* Skeleton Rows (3 items) */}
            <div className="divide-y divide-neutral-200/70">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="grid grid-cols-1 items-center gap-4 px-6 py-5 sm:grid-cols-12"
                >
                  {/* Product Details */}
                  <div className="flex items-center gap-4 sm:col-span-6">
                    <div className="h-24 w-20 shrink-0 rounded-xl bg-neutral-200" />
                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="h-3 w-24 rounded bg-neutral-200" />
                      <div className="h-5 w-48 max-w-full rounded bg-neutral-200" />
                      <div className="h-3.5 w-32 rounded bg-neutral-200" />
                    </div>
                  </div>

                  {/* Unit Price */}
                  <div className="sm:col-span-2 sm:text-center">
                    <div className="mx-auto h-4 w-14 rounded bg-neutral-200" />
                  </div>

                  {/* Quantity Controls */}
                  <div className="sm:col-span-2">
                    <div className="mx-auto h-9 w-24 rounded-lg bg-neutral-200" />
                  </div>

                  {/* Subtotal + Delete */}
                  <div className="flex items-center justify-end gap-3 sm:col-span-2">
                    <div className="h-4 w-16 rounded bg-neutral-200" />
                    <div className="h-5 w-5 rounded bg-neutral-200" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Bar: Continue Shopping + Discount Code */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="h-4 w-36 rounded bg-neutral-200" />
            <div className="flex items-center gap-3">
              <div className="h-11 w-52 rounded-xl bg-neutral-200" />
              <div className="h-11 w-28 rounded-xl bg-neutral-200" />
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-4">
          <div className="rounded-2xl border border-neutral-200/70 bg-white p-6">
            <div className="mb-6 h-6 w-36 rounded bg-neutral-200" />

            <div className="space-y-4 border-b border-neutral-200/70 pb-5">
              <div className="flex justify-between">
                <div className="h-4 w-28 rounded bg-neutral-200" />
                <div className="h-4 w-16 rounded bg-neutral-200" />
              </div>
              <div className="flex justify-between">
                <div className="h-4 w-32 rounded bg-neutral-200" />
                <div className="h-4 w-14 rounded bg-neutral-200" />
              </div>
              <div className="flex justify-between">
                <div className="h-4 w-36 rounded bg-neutral-200" />
                <div className="h-4 w-14 rounded bg-neutral-200" />
              </div>
            </div>

            {/* Total Box */}
            <div className="my-5 rounded-xl bg-neutral-100 p-4">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <div className="h-4 w-24 rounded bg-neutral-200" />
                  <div className="h-3 w-44 rounded bg-neutral-200" />
                </div>
                <div className="h-6 w-20 rounded bg-neutral-200" />
              </div>
            </div>

            {/* Checkout Buttons */}
            <div className="space-y-3">
              <div className="h-12 w-full rounded-xl bg-neutral-200" />
              <div className="h-12 w-full rounded-xl bg-neutral-200" />
            </div>

            <div className="mt-5 flex flex-col items-center gap-2">
              <div className="h-3 w-40 rounded bg-neutral-200" />
              <div className="h-6 w-60 rounded bg-neutral-200" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}