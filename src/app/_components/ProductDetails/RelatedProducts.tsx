"use client";

import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper/types";
import "swiper/css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import type { Product } from "@/api/types/product";
import ProductCard from "../Home/ProductCard";

export default function RelatedProducts({ products }: { products: Product[] }) {
  const swiperRef = useRef<SwiperType | null>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  if (products.length === 0) return null;

  const sync = (s: SwiperType) => {
    setAtStart(s.isBeginning);
    setAtEnd(s.isEnd);
  };

  return (
    <section className="container mx-auto px-4 pb-16 sm:px-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="h-8 w-1.5 rounded-full bg-linear-to-b from-emerald-500 to-emerald-700" />
          <h2 className="text-2xl/8 font-bold text-gray-800">
            You May Also <span className="text-emerald-600">Like</span>
          </h2>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous products"
            disabled={atStart}
            onClick={() => swiperRef.current?.slidePrev()}
            className="flex size-9 items-center justify-center rounded-full bg-gray-100 text-xs text-gray-600 transition-colors hover:bg-gray-200 disabled:opacity-40 disabled:hover:bg-gray-100"
          >
            <FaChevronLeft />
          </button>
          <button
            type="button"
            aria-label="Next products"
            disabled={atEnd}
            onClick={() => swiperRef.current?.slideNext()}
            className="flex size-9 items-center justify-center rounded-full bg-gray-100 text-xs text-gray-600 transition-colors hover:bg-gray-200 disabled:opacity-40 disabled:hover:bg-gray-100"
          >
            <FaChevronRight />
          </button>
        </div>
      </div>

      {/* Carousel */}
      <Swiper
        className="mt-6"
        spaceBetween={16}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
          1280: { slidesPerView: 5 },
        }}
        onSwiper={(s) => {
          swiperRef.current = s;
          sync(s);
        }}
        onSlideChange={sync}
        onBreakpoint={sync}
      >
        {products.map((product) => (
          <SwiperSlide key={product._id} className="h-auto!">
            <ProductCard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
