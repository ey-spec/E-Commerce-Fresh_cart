import Image from "next/image";
import Link from "next/link";
import {
  FaArrowsRotate,
  FaPlus,
  FaRegEye,
  FaRegStar,
  FaStar,
  FaStarHalfStroke,
} from "react-icons/fa6";
import type { Product } from "@/api/types/product";
import CardHeart from "../Wishlist/CardHeart";
import AddToCartBtn from "../Cart/AddToCartBtn";


function getSale(price: number, priceAfterDiscount?: number) {
  const hasDiscount =
    priceAfterDiscount !== undefined && priceAfterDiscount < price;

  return {
    hasDiscount,
    finalPrice: hasDiscount ? priceAfterDiscount : price,
    percent: hasDiscount
      ? Math.round(((price - priceAfterDiscount) / price) * 100)
      : 0,
  };
}

export default function ProductCard({ product }: { product: Product }) {
  const sale = getSale(product.price, product.priceAfterDiscount);

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-lg border border-gray-200 bg-white">
      {/* Image + quick actions */}
      <div className="relative h-60 shrink-0 bg-white">
        {sale.hasDiscount && (
          <span className="absolute top-3 left-3 z-10 rounded bg-red-500 px-2 py-0.5 text-xs font-semibold text-white">
            -{sale.percent}%
          </span>
        )}

        <Image
          src={product.imageCover}
          alt={product.title}
          fill
          sizes="(min-width: 1536px) 20vw, (min-width: 1024px) 25vw, 100vw"
          className="object-contain"
        />

        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <CardHeart productId={product._id} />

          <button
            type="button"
            aria-label="Compare"
            className="flex size-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-sm"
          >
            <FaArrowsRotate />
          </button>
          <Link
            href={`/products/${product._id}`}
            aria-label="Quick view"
            className="flex size-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-sm"
          >
            <FaRegEye />
          </Link>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-1 p-4">
        <span className="text-xs/4 font-medium text-gray-500">
          {product.category.name}
        </span>

        <Link
          href={`/products/${product._id}`}
          className="line-clamp-2 text-base/6 font-medium text-gray-700"
        >
          {product.title}
        </Link>

        <div className="flex items-center">
          <div className="flex pt-[3px] pr-2 pb-[5px] text-yellow-400">
            {[1, 2, 3, 4, 5].map((star) => {
              if (star <= product.ratingsAverage) {
                return <FaStar key={star} className="mx-0.5 text-base" />;
              }
              if (star - 0.5 <= product.ratingsAverage) {
                return (
                  <FaStarHalfStroke key={star} className="mx-0.5 text-base" />
                );
              }
              return <FaRegStar key={star} className="mx-0.5 text-base" />;
            })}
          </div>
          <span className="text-xs/4 font-medium text-gray-500">
            {product.ratingsAverage.toFixed(1)} ({product.ratingsQuantity})
          </span>
        </div>

        <div className="mt-auto flex items-center justify-between pt-1">
          <div className="flex items-baseline gap-2">
            <span
              className={`text-lg/7 font-bold ${sale.hasDiscount ? "text-primary-600" : "text-gray-800"}`}
            >
              {sale.finalPrice} EGP
            </span>
            {sale.hasDiscount && (
              <span className="text-sm text-gray-400 line-through">
                {product.price} EGP
              </span>
            )}
          </div>
          <AddToCartBtn 
            productId={product._id}
            className="flex size-10 items-center justify-center rounded-full bg-primary-600 text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            <FaPlus />
          </AddToCartBtn>
        </div>
      </div>
    </div>
  );
}
