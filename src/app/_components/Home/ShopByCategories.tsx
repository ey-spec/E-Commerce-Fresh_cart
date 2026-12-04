import { getCategories } from "@/api/services/categories.service";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaTriangleExclamation } from "react-icons/fa6";

export default async function CategoriesSection() {
  const cat = await getCategories();

  return (
    <section className="container mx-auto px-4">
      {/* Header */}
      <div className="flex flex-col items-end lg:flex-row lg:items-center lg:justify-between">
        <div className="flex w-full items-center gap-3 py-8 lg:w-auto">
          <span className="h-8 w-1.5 rounded-full bg-linear-to-b from-emerald-500 to-emerald-700" />
          <h2 className="text-2xl/8 font-bold text-gray-800 lg:text-3xl/9">
            Shop By <span className="text-emerald-600">Category</span>
          </h2>
        </div>

        <Link
          href="/categories"
          className="flex items-center text-base/6 font-medium text-primary-600"
        >
          View All Categories
          <FaArrowRight className="ml-2 text-sm" aria-hidden="true" />
        </Link>
      </div>

      {/* Grid: 4. replace this whole block */}
      {!cat ? (
        <div className="mt-8 flex flex-col items-center gap-3 rounded-lg border border-red-100 bg-red-50 p-8 text-center">
          <FaTriangleExclamation
            className="text-3xl text-red-500"
            aria-hidden="true"
          />
          <h3 className="text-lg font-semibold text-gray-800">
            Couldn&apos;t load categories
          </h3>
          <p className="text-sm text-gray-500">
            Please check your connection and refresh the page.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-6">
          {cat.map((category) => (
            <Link
              key={category._id}
              href={`/products?category=${category._id}`}
              className="flex h-full flex-col items-center gap-3 rounded-lg bg-white p-4 shadow-sm"
            >
              <div className="relative size-20 shrink-0 overflow-hidden rounded-full bg-primary-100">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <h3 className="text-center text-base/6 font-medium text-gray-700">
                {category.name}
              </h3>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
