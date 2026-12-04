import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, FolderOpen } from "lucide-react";
import { getCategories } from "@/api/services/categories.service";
import { getSubCategories } from "@/api/services/subCat.service";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [categories, subCategories] = await Promise.all([
    getCategories(),
    getSubCategories(id),
  ]);

  const category = categories?.find((c) => c._id === id);
  if (!category) notFound();

  const subs = subCategories ?? [];

  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* Hero */}
      <div className="bg-linear-to-br from-primary-600 via-primary-500 to-primary-400 text-white">
        <div className="container mx-auto px-4 py-12 sm:py-16">
          <nav className="flex items-center gap-2 text-sm text-white/70 mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-white/40">/</span>
            <Link
              href="/categories"
              className="hover:text-white transition-colors"
            >
              Categories
            </Link>
            <span className="text-white/40">/</span>
            <span className="text-white font-medium">{category.name}</span>
          </nav>

          <div className="flex items-center gap-5">
            <div className="relative w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm shadow-xl ring-1 ring-white/30 overflow-hidden">
              <Image
                src={category.image}
                alt={category.name}
                fill
                sizes="64px"
                className="object-contain p-2"
              />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                {category.name}
              </h1>
              <p className="text-white/80 mt-1">
                Choose a subcategory to browse products
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Subcategories */}
      <div className="container mx-auto px-4 py-10">
        <Link
          href="/categories"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-primary-600 transition-colors mb-6"
        >
          <ArrowLeft size={16} />
          <span>Back to Categories</span>
        </Link>

        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900">
            {subs.length} {subs.length === 1 ? "Subcategory" : "Subcategories"}{" "}
            in {category.name}
          </h2>
        </div>

        {subs.length === 0 ? (
          <p className="text-center text-gray-500">
            No subcategories available for this category.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {subs.map((sub) => (
              <Link
                key={sub._id}
                href={`/products?subcategory=${sub._id}`}
                className="group bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-xl hover:border-primary-200 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-14 h-14 rounded-xl bg-primary-50 flex items-center justify-center mb-4 group-hover:bg-primary-100 transition-colors">
                  <FolderOpen size={24} className="text-primary-600" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg group-hover:text-primary-600 transition-colors mb-2">
                  {sub.name}
                </h3>
                <div className="flex items-center gap-2 text-sm text-primary-600 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Browse Products</span>
                  <ArrowRight size={12} />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
