import { getOneProduct, getRelatedProducts } from "@/api/services/products.service";
import ProductDetailsTop from "@/app/_components/ProductDetails/ProductDetailsTop";
import ProductTabs from "@/app/_components/ProductDetails/ProductsTabs";
import RelatedProducts from "@/app/_components/ProductDetails/RelatedProducts";
import Link from "next/link";
import { FaTriangleExclamation } from "react-icons/fa6";

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getOneProduct(id);

  if (!product) {
    return (
      <section className="container mx-auto px-4 py-16 sm:px-8">
        <div className="flex flex-col items-center gap-3 rounded-lg border border-red-100 bg-red-50 p-8 text-center">
          <FaTriangleExclamation
            className="text-3xl text-red-500"
            aria-hidden="true"
          />
          <h2 className="text-lg font-semibold text-gray-800">
            Couldn&apos;t load this product
          </h2>
          <p className="text-sm text-gray-500">
            Please check your connection and refresh the page.
          </p>
          <Link
            href="/"
            className="mt-2 rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-700"
          >
            Back to home
          </Link>
        </div>
      </section>
    );
  }

  const all = await getRelatedProducts(product.category._id);
  const related = all?.filter((p) => p._id !== product._id) ?? [];

  return (
    <>
      <ProductDetailsTop product={product} />
      <ProductTabs product={product} />
      {all ? (
        <RelatedProducts products={related} />
      ) : (
        <section className="container mx-auto px-4 pb-16 sm:px-8">
          <div className="flex flex-col items-center gap-3 rounded-lg border border-red-100 bg-red-50 p-8 text-center">
            <FaTriangleExclamation
              className="text-3xl text-red-500"
              aria-hidden="true"
            />
            <h3 className="text-lg font-semibold text-gray-800">
              Couldn&apos;t load related products
            </h3>
          </div>
        </section>
      )}
    </>
  );
}
