"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FaBox,
  FaCheck,
  FaHeadset,
  FaPen,
  FaRegStar,
  FaRotateLeft,
  FaStar,
  FaStarHalfStroke,
  FaTruck,
} from "react-icons/fa6";
import type { ProductDetails } from "@/api/types/product";

const keyFeatures = [
  "Premium Quality Product",
  "100% Authentic Guarantee",
  "Fast & Secure Packaging",
  "Quality Tested",
];

const shippingPoints = [
  "Free shipping on orders over 500 EGP",
  "Delivery within 2–5 business days",
  "Track your order anytime from your account",
];

const returnPoints = [
  "30-day money-back return",
  "Items must be unused and in the original packaging",
  "Refund within 5–7 business days after we receive the item",
];

function Stars({
  value,
  className = "text-sm",
}: {
  value: number;
  className?: string;
}) {
  return (
    <div className="flex text-yellow-400" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((star) => {
        if (star <= value)
          return <FaStar key={star} className={`mr-0.5 ${className}`} />;
        if (star - 0.5 <= value)
          return (
            <FaStarHalfStroke key={star} className={`mr-0.5 ${className}`} />
          );
        return <FaRegStar key={star} className={`mr-0.5 ${className}`} />;
      })}
    </div>
  );
}

export default function ProductTabs({ product }: { product: ProductDetails }) {
  const [tab, setTab] = useState<"details" | "reviews" | "shipping">("details");
  const reviews = product.reviews ?? [];

  const tabs = [
    { id: "details", label: "Product Details", icon: FaBox },
    {
      id: "reviews",
      label: `Reviews (${product.ratingsQuantity})`,
      icon: FaStar,
    },
    { id: "shipping", label: "Shipping & Returns", icon: FaTruck },
  ] as const;

  const info = [
    { label: "Category", value: product.category.name },
    { label: "Subcategory", value: product.subcategory?.[0]?.name ?? "—" },
    { label: "Brand", value: product.brand?.name ?? "—" },
    { label: "Items Sold", value: `${product.sold}+ sold` },
  ];

  const distribution = [5, 4, 3, 2, 1].map((stars) => {
    const count = reviews.filter((r) => Math.round(r.rating) === stars).length;
    return {
      stars,
      count,
      percent: reviews.length ? (count / reviews.length) * 100 : 0,
    };
  });

  return (
    <section className="container mx-auto px-4 pb-10 sm:px-8">
      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        {/* Tab bar */}
        <div
          role="tablist"
          aria-label="Product information"
          className="flex overflow-x-auto border-b border-gray-100 px-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {tabs.map(({ id, label, icon: Icon }) => {
            const selected = tab === id;
            return (
              <button
                key={id}
                id={`tab-${id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`panel-${id}`}
                onClick={() => setTab(id)}
                className={`-mb-px flex shrink-0 items-center gap-2 border-b-2 px-4 py-4 text-sm font-medium transition-colors ${
                  selected
                    ? "border-primary-600 text-primary-600"
                    : "border-transparent text-gray-500 hover:text-gray-800"
                }`}
              >
                <Icon className="text-xs" aria-hidden="true" />
                {label}
              </button>
            );
          })}
        </div>

        <div className="p-5 sm:p-6">
          {/* Product details */}
          {tab === "details" && (
            <div
              role="tabpanel"
              id="panel-details"
              aria-labelledby="tab-details"
            >
              <h2 className="text-base/6 font-bold text-gray-900">
                About this Product
              </h2>
              <p className="mt-2 text-sm/6 font-medium text-gray-600">
                {product.description}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-lg bg-gray-50 p-4">
                  <h3 className="text-sm/5 font-bold text-gray-900">
                    Product Information
                  </h3>
                  <dl className="mt-3 space-y-2.5">
                    {info.map(({ label, value }) => (
                      <div
                        key={label}
                        className="flex items-center justify-between gap-4 text-xs/4"
                      >
                        <dt className="font-medium text-gray-500">{label}</dt>
                        <dd className="text-right font-semibold text-gray-900">
                          {value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="rounded-lg bg-gray-50 p-4">
                  <h3 className="text-sm/5 font-bold text-gray-900">
                    Key Features
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {keyFeatures.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-xs/4 font-medium text-gray-700"
                      >
                        <FaCheck
                          className="text-primary-600"
                          aria-hidden="true"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Reviews */}
          {tab === "reviews" && (
            <div
              role="tabpanel"
              id="panel-reviews"
              aria-labelledby="tab-reviews"
              className="grid grid-cols-1 gap-6 lg:grid-cols-12"
            >
              {/* Summary */}
              <div className="rounded-lg bg-gray-50 p-5 lg:col-span-4">
                <div className="flex items-center gap-4">
                  <span className="text-5xl/none font-bold text-gray-900">
                    {product.ratingsAverage.toFixed(1)}
                  </span>
                  <div>
                    <Stars
                      value={product.ratingsAverage}
                      className="text-base"
                    />
                    <p className="mt-1 text-xs/4 font-medium text-gray-500">
                      Based on {product.ratingsQuantity} reviews
                    </p>
                  </div>
                </div>

                {reviews.length > 0 && (
                  <ul className="mt-5 space-y-2">
                    {distribution.map(({ stars, count, percent }) => (
                      <li
                        key={stars}
                        className="flex items-center gap-3 text-xs/4 font-medium text-gray-600"
                      >
                        <span className="flex w-6 items-center gap-1">
                          {stars}
                          <FaStar
                            className="text-[10px] text-yellow-400"
                            aria-hidden="true"
                          />
                        </span>
                        <span className="h-2 flex-1 overflow-hidden rounded-full bg-gray-200">
                          <span
                            className="block h-full rounded-full bg-yellow-400"
                            style={{ width: `${percent}%` }}
                          />
                        </span>
                        <span className="w-5 text-right text-gray-500">
                          {count}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                <button
                  type="button"
                  className="mt-5 flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white text-sm font-medium text-gray-700 transition-colors hover:border-primary-600 hover:text-primary-600"
                >
                  <FaPen className="text-xs" aria-hidden="true" />
                  Write a Review
                </button>
              </div>

              {/* List */}
              <div className="lg:col-span-8">
                {reviews.length === 0 ? (
                  <div className="flex h-full min-h-48 flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-gray-200 p-8 text-center">
                    <span className="flex size-12 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                      <FaRegStar aria-hidden="true" />
                    </span>
                    <h3 className="text-sm/5 font-semibold text-gray-900">
                      No reviews yet
                    </h3>
                    <p className="text-xs/4 font-medium text-gray-500">
                      Be the first to share what you think about this product.
                    </p>
                  </div>
                ) : (
                  <ul className="divide-y divide-gray-100">
                    {reviews.map((review) => (
                      <li
                        key={review._id}
                        className="flex gap-3 py-4 first:pt-0 last:pb-0"
                      >
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-100 text-sm font-bold text-primary-700">
                          {review.user.name.charAt(0).toUpperCase()}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                            <span className="text-sm/5 font-semibold text-gray-900">
                              {review.user.name}
                            </span>
                            <time
                              dateTime={review.createdAt}
                              className="text-xs/4 font-medium text-gray-400"
                            >
                              {new Date(review.createdAt).toLocaleDateString(
                                "en-GB",
                                {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                  timeZone: "UTC",
                                },
                              )}
                            </time>
                          </div>
                          <div className="mt-1">
                            <Stars value={review.rating} className="text-xs" />
                          </div>
                          <p className="mt-2 text-sm/6 font-medium text-gray-600">
                            {review.review}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}

          {/* Shipping & returns */}
          {tab === "shipping" && (
            <div
              role="tabpanel"
              id="panel-shipping"
              aria-labelledby="tab-shipping"
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {[
                  { title: "Shipping", icon: FaTruck, points: shippingPoints },
                  {
                    title: "Returns & Refunds",
                    icon: FaRotateLeft,
                    points: returnPoints,
                  },
                ].map(({ title, icon: Icon, points }) => (
                  <div key={title} className="rounded-lg bg-gray-50 p-5">
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 items-center justify-center rounded-full bg-primary-100 text-primary-600">
                        <Icon aria-hidden="true" />
                      </span>
                      <h3 className="text-sm/5 font-bold text-gray-900">
                        {title}
                      </h3>
                    </div>
                    <ul className="mt-4 space-y-2.5">
                      {points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-sm/5 font-medium text-gray-600"
                        >
                          <FaCheck
                            className="mt-1 shrink-0 text-xs text-primary-600"
                            aria-hidden="true"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <Link
                href="/contact"
                className="mt-4 flex items-center gap-3 rounded-lg border border-primary-100 bg-primary-50 p-4 transition-colors hover:bg-primary-100"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-primary-600">
                  <FaHeadset aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-sm/5 font-semibold text-gray-900">
                    Need help with an order?
                  </span>
                  <span className="block text-xs/4 font-medium text-primary-700">
                    Contact our support team, available 24/7
                  </span>
                </span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
