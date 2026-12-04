// src/app/_components/Home/Skeletons.tsx
export function CategoriesSkeleton() {
  return (
    <section
      className="container mx-auto px-4"
      aria-busy="true"
      aria-label="Loading categories"
    >
      <div className="flex items-center gap-3 py-8">
        <div className="h-8 w-1.5 rounded-full bg-gray-200 animate-pulse" />
        <div className="h-8 w-56 rounded bg-gray-200 animate-pulse" />
      </div>
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="flex flex-col items-center gap-3 rounded-lg bg-white p-4 shadow-sm"
          >
            <div className="size-20 rounded-full bg-gray-200 animate-pulse" />
            <div className="h-4 w-20 rounded bg-gray-200 animate-pulse" />
          </div>
        ))}
      </div>
    </section>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-lg border border-gray-200 bg-white">
      <div className="h-60 bg-gray-200 animate-pulse" />
      <div className="flex flex-col gap-3 p-4">
        <div className="h-3 w-16 rounded bg-gray-200 animate-pulse" />
        <div className="h-4 w-full rounded bg-gray-200 animate-pulse" />
        <div className="h-4 w-2/3 rounded bg-gray-200 animate-pulse" />
        <div className="flex items-center justify-between pt-2">
          <div className="h-6 w-20 rounded bg-gray-200 animate-pulse" />
          <div className="size-10 rounded-full bg-gray-200 animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export function FeaturedProductsSkeleton() {
  return (
    <section
      className="container mx-auto mt-28 px-4 sm:px-8"
      aria-busy="true"
      aria-label="Loading products"
    >
      <div className="flex items-center gap-3">
        <div className="h-8 w-1.5 rounded-full bg-gray-200 animate-pulse" />
        <div className="h-9 w-64 rounded bg-gray-200 animate-pulse" />
      </div>
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-4 2xl:grid-cols-5">
        {Array.from({ length: 10 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    </section>
  );
}
