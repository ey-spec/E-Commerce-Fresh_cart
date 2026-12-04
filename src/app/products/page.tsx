import Link from "next/link";
import { PackageOpen } from "lucide-react";
import ProductCard from "../_components/Home/ProductCard";
import {
  FaBoxOpen,
  FaFilter,
  FaLayerGroup,
  FaTriangleExclamation,
  FaXmark,
} from "react-icons/fa6";
import { getproducts } from "@/api/services/products.service";
import { getCategories } from "@/api/services/categories.service";
import { getSubCategory } from "@/api/services/subCat.service";
import { getBrand } from "@/api/services/brands.service";


export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{
    category?: string;
    subcategory?: string;
    brand?: string;
  }>;
}) {
  const { category, subcategory, brand } = await searchParams;

  const [products, categories, sub, brandData] = await Promise.all([
    getproducts({ category, subcategory, brand }),
    category ? getCategories() : null,
    subcategory ? getSubCategory(subcategory) : null,
    brand ? getBrand(brand) : null,
  ]);

  const filterName =
    sub?.name ??
    brandData?.name ??
    categories?.find((c) => c._id === category)?.name;

  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* Hero */}
      <div className="bg-linear-to-br from-primary-600 via-primary-500 to-primary-400 text-white">
        <div className="container mx-auto px-4 py-10 sm:py-14">
          <nav className="flex items-center gap-2 text-sm text-white/70 mb-6 flex-wrap">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-white/40">/</span>
            <span className="text-white font-medium">All Products</span>
          </nav>

          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-xl ring-1 ring-white/30">
              <PackageOpen size={30} />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                All Products
              </h1>
              <p className="text-white/80 mt-1">
                Explore our complete product collection
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Products */}
      <div className="container mx-auto px-4 py-8">
        {!products ? (
          <div className="flex flex-col items-center gap-3 rounded-lg border border-red-100 bg-red-50 p-8 text-center">
            <FaTriangleExclamation
              className="text-3xl text-red-500"
              aria-hidden="true"
            />
            <h3 className="text-lg font-semibold text-gray-800">
              Couldn&apos;t load products
            </h3>
            <p className="text-sm text-gray-500">
              Please check your connection and refresh the page.
            </p>
          </div>
        ) : (
          <>
            {(category || subcategory || brand) && (
              <div className="mb-6 flex items-center gap-3 flex-wrap">
                <span className="flex items-center gap-2 text-sm text-gray-600">
                  <FaFilter />
                  Active Filters:
                </span>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-100 text-primary-700 text-sm font-medium hover:bg-primary-200 transition-colors"
                >
                  <FaLayerGroup className="text-xs" />
                  {filterName ?? "Filter"}
                  <FaXmark className="text-xs" />
                </Link>
                <Link
                  href="/products"
                  className="text-sm text-gray-500 hover:text-gray-700 underline"
                >
                  Clear all
                </Link>
              </div>
            )}

            <div className="mb-6 text-sm text-gray-500">
              Showing {products.length} products
            </div>

            {products.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-5">
                  <FaBoxOpen className="text-3xl text-gray-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  No Products Found
                </h3>
                <p className="text-gray-500 mb-6">
                  No products match your current filters.
                </p>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-600 text-white font-semibold hover:bg-primary-700 transition-colors"
                >
                  View All Products
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
