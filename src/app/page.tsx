import Image from "next/image";
import TopBar from "./_components/Home/TopBar";
import HeroSlide from "./_components/Home/HerloSlide";
import Carousel from "./_components/Carousel";
import CategoriesSection from "./_components/Home/ShopByCategories";
import PromoBanners from "./_components/Home/AdsCards";
import FeaturedProducts from "./_components/Home/FeaturedProducts";
import NewsletterAndPerks from "./_components/Home/NewsletterAndPerks";
import { Suspense } from "react";
import {
  CategoriesSkeleton,
  FeaturedProductsSkeleton,
} from "./_components/Home/Skeletons";

const slides = [
  {
    title: "Fresh Products Delivered to your Door",
    text: "Get 20% off your first order",
    primaryBtn: {
      label: "Shop Now",
      href: "/products",
      color: "var(--color-green-500)",
    },
    secondaryBtn: { label: "View Deals", href: "/deals" },
  },
  {
    title: "Premium Quality Guaranteed",
    text: "Fresh from farm to your table",
    primaryBtn: {
      label: "Shop Now",
      href: "/products",
      color: "var(--color-blue-500)",
    },
    secondaryBtn: { label: "Learn More", href: "/about" },
  },
  {
    title: "Fast & Free Delivery",
    text: "Same day delivery available",
    primaryBtn: {
      label: "Shop Now",
      href: "/products",
      color: "var(--color-purple-500)",
    },
    secondaryBtn: { label: "Contact Us", href: "/contact" },
  },
];

export default function Home() {
  return (
    <>
      <Carousel loop navigation pagination>
        {slides.map((slide) => (
          <HeroSlide key={slide.title} {...slide} />
        ))}
      </Carousel>

      <Suspense fallback={<CategoriesSkeleton />}>
        <CategoriesSection />
      </Suspense>

      <PromoBanners />

      <Suspense fallback={<FeaturedProductsSkeleton />}>
        <FeaturedProducts />
      </Suspense>

      <NewsletterAndPerks />
    </>
  );
}
