"use client";

import { Children, type ReactNode } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Carousel({
  children,
  slidesPerView = 1,
  spaceBetween = 0,
  loop = false,
  navigation = false,
  pagination = false,
}: {
  children: ReactNode;
  slidesPerView?: number;
  spaceBetween?: number;
  loop?: boolean;
  navigation?: boolean;
  pagination?: boolean;
}) {
  return (
    <Swiper
      modules={[Navigation, Pagination]}
      slidesPerView={slidesPerView}
      spaceBetween={spaceBetween}
      loop={loop}
      navigation={navigation}
      pagination={pagination ? { clickable: true } : false}
    >
      {Children.map(children, (child) => (
        <SwiperSlide>{child}</SwiperSlide>
      ))}
    </Swiper>
  );
}


