import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";

export default function PromoBanners() {
  return (
    <section className="container mx-auto mt-20 px-4 sm:px-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Card 1 */}
        <div className="relative overflow-hidden rounded-2xl bg-linear-[157.49deg] from-emerald-500 to-emerald-700 p-8">
          <span className="absolute -top-20 -right-20 size-40 rounded-full bg-white/10" />
          <span className="absolute -bottom-16 -left-16 size-32 rounded-full bg-white/10" />

          <div className="relative">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-sm/5 font-medium text-white">
              <span>🔥</span>
              <span>Deal of the Day</span>
            </div>
            <h3 className="mb-2 text-2xl/8 font-bold text-white lg:text-3xl/9">
              Fresh Organic Fruits
            </h3>
            <p className="mb-4 text-base/6 text-white/80">
              Get up to 40% off on selected organic fruits
            </p>
            <div className="mb-6 flex items-center gap-4">
              <span className="text-3xl/9 font-bold text-white">40% OFF</span>
              <span className="text-sm/5 text-white/70">
                Use code: <b className="text-white">ORGANIC40</b>
              </span>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-base/6 font-semibold text-emerald-600"
            >
              Shop Now
              <FaArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Card 2 */}
        <div className="relative overflow-hidden rounded-2xl bg-linear-[157.49deg] from-orange-400 to-rose-500 p-8">
          <span className="absolute -top-20 -right-20 size-40 rounded-full bg-white/10" />
          <span className="absolute -bottom-16 -left-16 size-32 rounded-full bg-white/10" />

          <div className="relative">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-sm/5 font-medium text-white">
              <span>✨</span>
              <span>New Arrivals</span>
            </div>
            <h3 className="mb-2 text-2xl/8 font-bold text-white lg:text-3xl/9">
              Exotic Vegetables
            </h3>
            <p className="mb-4 text-base/6 text-white/80">
              Discover our latest collection of premium vegetables
            </p>
            <div className="mb-6 flex items-center gap-4">
              <span className="text-3xl/9 font-bold text-white">25% OFF</span>
              <span className="text-sm/5 text-white/70">
                Use code: <b className="text-white">FRESH25</b>
              </span>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-base/6 font-semibold text-orange-500"
            >
              Explore Now
              <FaArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
