"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaBolt,
  FaCartShopping,
  FaChevronRight,
  FaHouse,
  FaMinus,
  FaPlus,
  FaRegStar,
  FaRotateLeft,
  FaShareNodes,
  FaShieldHalved,
  FaStar,
  FaStarHalfStroke,
  FaTruck,
} from "react-icons/fa6";
import type { ProductDetails } from "@/api/types/product";
import DetailsHeart from "../Wishlist/DetailsHeart";
import AddToCartBtn from "../Cart/AddToCartBtn";

const perks = [
  { icon: FaTruck, title: "Free Delivery", text: "Orders over $50" },
  { icon: FaRotateLeft, title: "30 Days Return", text: "Money back" },
  { icon: FaShieldHalved, title: "Secure Payment", text: "100% Protected" },
];

export default function ProductDetailsTop({
  product,
}: {
  product: ProductDetails;
}) {
  const gallery = [product.imageCover, ...product.images];
  const [active, setActive] = useState(0);
  const [qty, setQty] = useState(1);

  const hasDiscount =
    product.priceAfterDiscount !== undefined &&
    product.priceAfterDiscount < product.price;
  const unitPrice = hasDiscount ? product.priceAfterDiscount! : product.price;
  const inStock = product.quantity > 0;
  const maxQty = Math.max(product.quantity, 1);

  return (
    <>
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="border-b border-gray-100 bg-white"
      >
        <div className="container mx-auto px-4 sm:px-8">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 py-3 text-xs/4 font-medium text-gray-500">
            <li className="flex items-center gap-1.5">
              <FaHouse className="text-[11px]" aria-hidden="true" />
              <Link href="/" className="hover:text-primary-600">
                Home
              </Link>
            </li>
            <li className="flex items-center gap-2">
              <FaChevronRight
                className="text-[9px] text-gray-400"
                aria-hidden="true"
              />
              <Link
                href={`/products?category=${product.category._id}`}
                className="hover:text-primary-600"
              >
                {product.category.name}
              </Link>
            </li>
            {product.subcategory?.[0] && (
              <li className="flex items-center gap-2">
                <FaChevronRight
                  className="text-[9px] text-gray-400"
                  aria-hidden="true"
                />
                <span>{product.subcategory[0].name}</span>
              </li>
            )}
            <li className="flex items-center gap-2">
              <FaChevronRight
                className="text-[9px] text-gray-400"
                aria-hidden="true"
              />
              <span aria-current="page" className="font-semibold text-gray-900">
                {product.title}
              </span>
            </li>
          </ol>
        </div>
      </nav>

      <section className="container mx-auto px-4 py-6 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Gallery */}
          <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm lg:col-span-3">
            <div className="relative aspect-3/4 overflow-hidden rounded-lg bg-gray-100 lg:aspect-2/3">
              <Image
                src={gallery[active]}
                alt={product.title}
                fill
                priority
                sizes="(min-width: 1024px) 25vw, 100vw"
                className="object-cover"
              />
            </div>

            {gallery.length > 1 && (
              <div className="mt-3 flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {gallery.map((src, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Show image ${i + 1}`}
                    aria-current={i === active}
                    className={`relative aspect-3/4 shrink-0 basis-[calc(25%-6px)] overflow-hidden rounded-md border-2 bg-gray-100 transition-colors ${
                      i === active
                        ? "border-gray-600"
                        : "border-transparent hover:border-gray-300"
                    }`}
                  >
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6 lg:col-span-9">
            {/* Tags */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-primary-50 px-2.5 py-1 text-[11px]/4 font-medium text-primary-700">
                {product.category.name}
              </span>
              {product.brand?.name && (
                <span className="rounded-full bg-gray-100 px-2.5 py-1 text-[11px]/4 font-medium text-gray-600">
                  {product.brand.name}
                </span>
              )}
            </div>

            <h1 className="mt-3 text-2xl/8 font-bold text-gray-900">
              {product.title}
            </h1>

            {/* Rating */}
            <div className="mt-2 flex items-center gap-2">
              <div className="flex text-yellow-400" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((star) => {
                  if (star <= product.ratingsAverage)
                    return <FaStar key={star} className="mr-0.5 text-sm" />;
                  if (star - 0.5 <= product.ratingsAverage)
                    return (
                      <FaStarHalfStroke key={star} className="mr-0.5 text-sm" />
                    );
                  return <FaRegStar key={star} className="mr-0.5 text-sm" />;
                })}
              </div>
              <span className="text-xs/4 font-medium text-gray-500">
                {product.ratingsAverage.toFixed(1)} ({product.ratingsQuantity}{" "}
                reviews)
              </span>
            </div>

            {/* Price */}
            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-2xl/8 font-bold text-gray-900">
                {unitPrice} EGP
              </span>
              {hasDiscount && (
                <span className="text-base text-gray-400 line-through">
                  {product.price} EGP
                </span>
              )}
            </div>

            {/* Stock */}
            <span
              className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px]/4 font-semibold ${
                inStock
                  ? "bg-primary-50 text-primary-700"
                  : "bg-red-50 text-red-600"
              }`}
            >
              <span
                className={`size-1.5 rounded-full ${inStock ? "bg-primary-600" : "bg-red-500"}`}
              />
              {inStock ? "In Stock" : "Out of Stock"}
            </span>

            <hr className="my-4 border-gray-100" />

            <p className="text-sm/6 font-medium text-gray-600">
              {product.description}
            </p>

            {/* Quantity */}
            <div className="mt-5">
              <span className="text-xs/4 font-medium text-gray-700">
                Quantity
              </span>
              <div className="mt-2 flex items-center gap-4">
                <div className="flex h-10 items-center rounded-lg border border-gray-200">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    disabled={qty <= 1}
                    className="flex size-10 items-center justify-center text-gray-600 transition-colors hover:text-primary-600 disabled:opacity-40"
                  >
                    <FaMinus className="text-xs" />
                  </button>
                  <span
                    aria-live="polite"
                    className="w-10 text-center text-sm font-semibold text-gray-900"
                  >
                    {qty}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQty((q) => Math.min(maxQty, q + 1))}
                    disabled={qty >= maxQty}
                    className="flex size-10 items-center justify-center text-gray-600 transition-colors hover:text-primary-600 disabled:opacity-40"
                  >
                    <FaPlus className="text-xs" />
                  </button>
                </div>
                <span className="text-xs/4 font-medium text-gray-400">
                  {product.quantity} available
                </span>
              </div>
            </div>

            {/* Total */}
            <div className="mt-5 flex items-center justify-between rounded-lg bg-gray-50 px-4 py-3.5">
              <span className="text-sm font-medium text-gray-600">
                Total Price:
              </span>
              <span className="text-xl/7 font-bold text-primary-600">
                {(unitPrice * qty).toFixed(2)} EGP
              </span>
            </div>

            {/* Actions */}
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <AddToCartBtn
                productId={product._id}
                disabled={!inStock}
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-primary-600 text-sm font-semibold text-white transition-colors enabled:hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <FaCartShopping aria-hidden="true" />
                Add to Cart
              </AddToCartBtn>
              <button
                type="button"
                disabled={!inStock}
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-gray-900 text-sm font-semibold text-white transition-colors hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <FaBolt aria-hidden="true" />
                Buy Now
              </button>
            </div>

            <div className="mt-3 flex gap-3">
              <DetailsHeart productId={product._id} />

              <button
                type="button"
                aria-label="Share"
                className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-gray-200 text-gray-700 transition-colors hover:border-primary-600 hover:text-primary-600"
              >
                <FaShareNodes />
              </button>
            </div>

            <hr className="my-5 border-gray-100" />

            {/* Perks */}
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {perks.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex items-center gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-100 text-sm text-primary-600">
                    <Icon aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs/4 font-semibold text-gray-900">
                      {title}
                    </p>
                    <p className="text-[11px]/4 font-medium text-gray-500">
                      {text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
