import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Lock,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Tag,
  Trash2,
  Truck,
} from "lucide-react";
import { getCartItems } from "@/api/services/cart.service";
import ClearCartBtn from "./../_components/Cart/ClearCartBtn";
import EmptyCart from "../_components/Cart/EmptyCart";
import DeleteOneItemBtn from "../_components/Cart/DeleteOneItemBtn";
import QuantityStepper from "../_components/Cart/QuantityStepper";

export default async function CartPage() {
  const cart = await getCartItems();
  const items = cart?.data.products ?? [];
  const FREE_SHIPPING_THRESHOLD = 500;
  const SHIPPING_FEE = 50;
  const subtotal = cart?.data.totalCartPrice ?? 0;
  const isFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shipping = isFreeShipping ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;
  const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
  const progress = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);
  const stages = {
    low: {
      box: "from-orange-50 to-amber-50",
      icon: "text-orange-500",
      track: "bg-orange-100",
      bar: "from-orange-400 to-amber-400",
    },
    mid: {
      box: "from-amber-50 to-yellow-50",
      icon: "text-amber-500",
      track: "bg-amber-100",
      bar: "from-amber-400 to-yellow-400",
    },
    done: {
      box: "from-primary-50 to-emerald-50",
      icon: "text-primary-600",
      track: "bg-primary-100",
      bar: "from-primary-500 to-emerald-400",
    },
  };

  const theme = isFreeShipping
    ? stages.done
    : progress >= 50
      ? stages.mid
      : stages.low;

  if (items.length === 0) return <EmptyCart />;
  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <Link href="/" className="hover:text-primary-600 transition">
              Home
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">Shopping Cart</span>
          </nav>

          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <span className="bg-linear-to-r from-primary-600 to-primary-700 text-white w-12 h-12 rounded-xl flex items-center justify-center">
              <ShoppingCart size={22} />
            </span>
            Shopping Cart
          </h1>
          <p className="text-gray-500 mt-2">
            You have{" "}
            <span className="font-semibold text-primary-600">
              {items.length} items
            </span>{" "}
            in your cart
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {items.map((item) => {
                const { product } = item;

                return (
                  <div
                    key={item._id}
                    className="relative bg-white rounded-2xl shadow-sm hover:shadow-md border border-gray-100 transition-all duration-300"
                  >
                    <div className="p-4 sm:p-5">
                      <div className="flex gap-4 sm:gap-6">
                        {/* Image */}
                        <Link
                          href={`/products/${product._id}`}
                          className="relative shrink-0 group"
                        >
                          <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-xl bg-linear-to-br from-gray-50 via-white to-gray-100 p-3 border border-gray-100 overflow-hidden">
                            <Image
                              src={product.imageCover}
                              alt={product.title}
                              fill
                              sizes="128px"
                              className="object-contain p-3 transition-transform duration-300 group-hover:scale-110"
                            />
                          </div>
                          {product.quantity > 0 && (
                            <div className="absolute -bottom-1 -right-1 bg-green-500 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
                              <Check size={10} />
                              In Stock
                            </div>
                          )}
                        </Link>

                        {/* Info */}
                        <div className="flex-1 min-w-0 flex flex-col">
                          <div className="mb-3">
                            <Link
                              href={`/products/${product._id}`}
                              className="group/title"
                            >
                              <h3 className="font-semibold text-gray-900 group-hover/title:text-primary-600 transition-colors leading-relaxed text-base sm:text-lg">
                                {product.title}
                              </h3>
                            </Link>
                            <div className="flex items-center gap-2 mt-2">
                              <span className="inline-block px-2.5 py-1 bg-linear-to-r from-primary-50 to-emerald-50 text-primary-700 text-xs font-medium rounded-full">
                                {product.category.name}
                              </span>
                              <span className="text-xs text-gray-400">•</span>
                              <span className="text-xs text-gray-500">
                                SKU: {product._id.slice(-6).toUpperCase()}
                              </span>
                            </div>
                          </div>

                          <div className="mb-4 flex items-baseline gap-2">
                            <span className="text-primary-600 font-bold text-lg">
                              {item.price} EGP
                            </span>
                            <span className="text-xs text-gray-400">
                              per unit
                            </span>
                          </div>

                          <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
                            {/* Quantity */}
                            <QuantityStepper
                              productId={item.product._id}
                              count={item.count}
                            />

                            {/* Total + remove */}
                            <div className="flex items-center gap-4">
                              <div className="text-right">
                                <p className="text-xs text-gray-400 mb-0.5">
                                  Total
                                </p>
                                <p className="text-xl font-bold text-gray-900">
                                  {item.price * item.count}{" "}
                                  <span className="text-sm font-medium text-gray-400">
                                    EGP
                                  </span>
                                </p>
                              </div>
                              <DeleteOneItemBtn
                                productId={item.product._id}
                                className="h-10 w-10 rounded-xl border border-red-200 bg-red-50 text-red-500 flex items-center justify-center transition-all duration-200 enabled:hover:bg-red-500 enabled:hover:text-white enabled:hover:border-red-500 disabled:cursor-not-allowed disabled:opacity-50"
                              >
                                <Trash2 size={14} />
                              </DeleteOneItemBtn>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            {/* Footer actions */}
            <div className="mt-6 pt-6 border-t border-gray-200 flex items-center justify-between">
              <Link
                href="/"
                className="text-primary-600 hover:text-primary-700 font-medium text-sm flex items-center gap-2"
              >
                <span>←</span> Continue Shopping
              </Link>
              <ClearCartBtn className="group flex items-center gap-2 text-sm text-gray-400 transition-colors enabled:hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-50">
                <Trash2
                  size={12}
                  className="transition-transform group-enabled:group-hover:scale-110"
                />
                <span>Clear all items</span>
              </ClearCartBtn>
            </div>
          </div>

          {/* Order summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden sticky top-24 shadow-sm">
              <div className="bg-linear-to-r from-primary-600 to-primary-700 px-6 py-4">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <ShoppingBag size={18} />
                  Order Summary
                </h2>
                <p className="text-primary-100 text-sm mt-1">
                  {cart?.numOfCartItems} item in your cart
                </p>
              </div>

              <div className="p-6 space-y-5">
                {/* Free shipping progress */}
                <div className={`bg-linear-to-r ${theme.box} rounded-xl p-4`}>
                  <div className="flex items-center gap-2 mb-2">
                    <Truck size={16} className={theme.icon} />
                    <span className="text-sm font-medium text-gray-700">
                      {isFreeShipping
                        ? "You've got free shipping!"
                        : `Add ${remaining} EGP for free shipping`}
                    </span>
                  </div>
                  <div
                    className={`h-2 ${theme.track} rounded-full overflow-hidden`}
                  >
                    <div
                      className={`h-full bg-linear-to-r ${theme.bar} rounded-full transition-all duration-500`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                {/* Totals */}
                <div className="space-y-3">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span className="font-medium text-gray-900">
                      {cart?.data.totalCartPrice} EGP
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className="font-medium text-gray-900">
                      {isFreeShipping ? "Free" : `${shipping} EGP`}
                    </span>
                  </div>
                  <div className="border-t border-dashed border-gray-200 pt-3 mt-3 flex justify-between items-baseline">
                    <span className="text-gray-900 font-semibold">Total</span>
                    <div className="text-right">
                      <span className="text-2xl font-bold text-gray-900">
                        {total}
                      </span>
                      <span className="text-sm text-gray-500 ml-1">EGP</span>
                    </div>
                  </div>
                </div>

                <button className="w-full flex items-center justify-center gap-2 py-3 border border-dashed border-gray-300 rounded-xl text-gray-600 hover:border-primary-400 hover:text-primary-600 hover:bg-primary-50/50 transition-all">
                  <Tag size={16} />
                  <span className="text-sm font-medium">Apply Promo Code</span>
                </button>

                <Link
                  href="/checkout"
                  className="w-full bg-linear-to-r from-primary-600 to-primary-700 text-white py-4 px-6 rounded-xl font-semibold hover:from-primary-700 hover:to-primary-800 transition-all flex items-center justify-center gap-3 shadow-lg shadow-primary-600/20 active:scale-[0.98]"
                >
                  <Lock size={16} />
                  <span>Secure Checkout</span>
                </Link>

                <div className="flex items-center justify-center gap-4 py-2">
                  <div className="flex items-center gap-1.5 text-xs text-gray-500">
                    <ShieldCheck size={14} className="text-green-500" />
                    <span>Secure Payment</span>
                  </div>
                  <div className="w-px h-4 bg-gray-200" />
                  <div className="flex items-center gap-1.5 text-xs text-gray-500">
                    <Truck size={14} className="text-blue-500" />
                    <span>Fast Delivery</span>
                  </div>
                </div>

                <Link
                  href="/"
                  className="flex items-center justify-center gap-1 text-primary-600 hover:text-primary-700 text-sm font-medium py-2"
                >
                  <ArrowRight size={14} className="rotate-180" /> Continue
                  Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
