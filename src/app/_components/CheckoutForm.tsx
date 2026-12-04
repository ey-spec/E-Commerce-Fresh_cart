"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { checkoutSchema, checkoutSchemaType } from "@/schemas/checkout.schema";
import type { CartResponse } from "@/api/types/cart";
import { useRouter } from "next/navigation";
import {
  LuBanknote,
  LuBuilding2,
  LuCheck,
  LuCreditCard,
  LuHouse,
  LuInfo,
  LuMapPin,
  LuPackage,
  LuPhone,
  LuShieldCheck,
  LuShoppingBag,
  LuTruck,
  LuWallet,
} from "react-icons/lu";
import { onlinePayment, cashOrder } from "@/actions/checkout.action";
import { useCart } from "@/context/Cart.context";
import { showError } from "@/lib/toast";

type PaymentMethod = "cash" | "online";
const FREE_SHIPPING_THRESHOLD = 500;
const SHIPPING_FEE = 50;

const inputClass =
  "w-full px-4 py-3.5 pl-14 border-2 rounded-xl focus:outline-none transition-all border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100";

const buttonLabels = {
  cash: "Place Order",
  online: "Proceed to Payment",
};

const cardClasses = {
  selected: "border-primary-500 bg-primary-50 shadow-sm",
  idle: "border-gray-200 hover:border-primary-200 hover:bg-gray-50",
};

const iconClasses = {
  selected: "bg-primary-600 text-white shadow-lg shadow-primary-500/30",
  onlineSelected:
    "bg-linear-to-br from-primary-500 to-blue-600 text-white shadow-lg shadow-primary-500/30",
  idle: "bg-gray-100 text-gray-400 group-hover:bg-gray-200",
};

function getShipping(subtotal: number) {
  if (subtotal >= FREE_SHIPPING_THRESHOLD) {
    return 0;
  }
  return SHIPPING_FEE;
}

function getItemsLabel(count: number) {
  if (count === 1) {
    return "item";
  }
  return "items";
}

export default function CheckoutForm({ cart }: { cart: CartResponse | null }) {
  const router = useRouter();
  const { clearIds } = useCart();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cash");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<checkoutSchemaType>({
    defaultValues: { details: "", phone: "", city: "" },
    resolver: zodResolver(checkoutSchema),
  });

  async function submitData(data: checkoutSchemaType) {
    const cartId = cart?.cartId;
    if (!cartId) {
      showError("Your cart is empty");
      return;
    }

    if (paymentMethod === "online") {
      const res = await onlinePayment(
        cartId,
        data,
        `${window.location.origin}/allorders`,
      );
      if (res.status === "success") {
        window.location.assign(res.session.url);
      } else {
        showError(res.message ?? "Payment failed");
      }
      return;
    }

    const res = await cashOrder(cartId, data);
    if (res.status === "success") {
      clearIds();
      router.push("/myorder");
    } else {
      showError(res.message ?? "Could not place order");
    }
  }

  function cardClassFor(method: PaymentMethod) {
    if (paymentMethod === method) {
      return cardClasses.selected;
    }
    return cardClasses.idle;
  }

  function iconClassFor(method: PaymentMethod) {
    if (paymentMethod !== method) {
      return iconClasses.idle;
    }
    if (method === "online") {
      return iconClasses.onlineSelected;
    }
    return iconClasses.selected;
  }

  const items = cart?.data?.products ?? [];
  const subtotal = cart?.data?.totalCartPrice ?? 0;
  const isFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shipping = getShipping(subtotal);
  const total = subtotal + shipping;
  const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
  const progress = Math.min((subtotal / FREE_SHIPPING_THRESHOLD) * 100, 100);
  const itemsCount = items.reduce((sum, item) => sum + item.count, 0);
  const itemsLabel = getItemsLabel(itemsCount);

  const cashSelected = paymentMethod === "cash";
  const onlineSelected = paymentMethod === "online";

  return (
    <form onSubmit={handleSubmit(submitData)}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Shipping address */}
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
            <div className="bg-linear-to-r from-primary-600 to-primary-700 px-6 py-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <LuHouse />
                Shipping Address
              </h2>
              <p className="text-primary-100 text-sm mt-1">
                Where should we deliver your order?
              </p>
            </div>
            <div className="p-6 space-y-5">
              <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl border border-blue-100">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                  <LuInfo className="text-blue-600 text-sm" />
                </div>
                <div>
                  <p className="text-sm text-blue-800 font-medium">
                    Delivery Information
                  </p>
                  <p className="text-xs text-blue-600 mt-0.5">
                    Please ensure your address is accurate for smooth delivery
                  </p>
                </div>
              </div>

              <div>
                <label
                  htmlFor="city"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  City <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                    <LuBuilding2 className="text-gray-500 text-sm" />
                  </div>
                  <input
                    {...register("city")}
                    id="city"
                    type="text"
                    className={inputClass}
                    placeholder="e.g. Cairo, Alexandria, Giza"
                  />
                </div>
                {errors.city && (
                  <p className="text-xs text-red-500 mt-1">
                    {errors.city.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="details"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Street Address <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-4 w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                    <LuMapPin className="text-gray-500 text-sm" />
                  </div>
                  <textarea
                    {...register("details")}
                    id="details"
                    rows={3}
                    className={`${inputClass} resize-none`}
                    placeholder="Street name, building number, floor, apartment..."
                  />
                </div>
                {errors.details && (
                  <p className="text-xs text-red-500 mt-1">
                    {errors.details.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                    <LuPhone className="text-gray-500 text-sm" />
                  </div>
                  <input
                    {...register("phone")}
                    id="phone"
                    type="tel"
                    className={inputClass}
                    placeholder="01xxxxxxxxx"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                    Egyptian numbers only
                  </span>
                </div>
                {errors.phone && (
                  <p className="text-xs text-red-500 mt-1">
                    {errors.phone.message}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Payment method */}
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
            <div className="bg-linear-to-r from-primary-600 to-primary-700 px-6 py-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <LuWallet />
                Payment Method
              </h2>
              <p className="text-primary-100 text-sm mt-1">
                Choose how you&apos;d like to pay
              </p>
            </div>
            <div className="p-6 space-y-4">
              <button
                type="button"
                onClick={() => setPaymentMethod("cash")}
                className={`w-full p-5 rounded-xl border-2 transition-all flex items-center gap-4 group ${cardClassFor("cash")}`}
              >
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all ${iconClassFor("cash")}`}
                >
                  <LuBanknote className="text-xl" />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-bold text-gray-900">Cash on Delivery</h3>
                  <p className="text-sm text-gray-500 mt-0.5">
                    Pay when your order arrives at your doorstep
                  </p>
                </div>
                <div className="w-7 h-7 rounded-full flex items-center justify-center transition-all border-2 border-gray-200">
                  {cashSelected && (
                    <span className="w-full h-full rounded-full bg-primary-600 text-white flex items-center justify-center">
                      <LuCheck className="text-xs" />
                    </span>
                  )}
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("online")}
                className={`w-full p-5 rounded-xl border-2 transition-all flex items-center gap-4 group ${cardClassFor("online")}`}
              >
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all ${iconClassFor("online")}`}
                >
                  <LuCreditCard className="text-xl" />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-bold text-gray-900">Pay Online</h3>
                  <p className="text-sm text-gray-500 mt-0.5">
                    Secure payment with Credit/Debit Card via Stripe
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <img
                      alt="Visa"
                      className="h-5"
                      src="https://img.icons8.com/color/48/visa.png"
                    />
                    <img
                      alt="Mastercard"
                      className="h-5"
                      src="https://img.icons8.com/color/48/mastercard.png"
                    />
                    <img
                      alt="Amex"
                      className="h-5"
                      src="https://img.icons8.com/color/48/amex.png"
                    />
                  </div>
                </div>
                <div className="w-7 h-7 rounded-full flex items-center justify-center transition-all border-2 border-gray-200">
                  {onlineSelected && (
                    <span className="w-full h-full rounded-full bg-primary-600 text-white flex items-center justify-center">
                      <LuCheck className="text-xs" />
                    </span>
                  )}
                </div>
              </button>

              <div className="flex items-center gap-3 p-4 bg-linear-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100 mt-4">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                  <LuShieldCheck className="text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-green-800">
                    Secure &amp; Encrypted
                  </p>
                  <p className="text-xs text-green-600 mt-0.5">
                    Your payment info is protected with 256-bit SSL encryption
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Order summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm sticky top-4">
            <div className="bg-linear-to-r from-primary-600 to-primary-700 px-6 py-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <LuShoppingBag />
                Order Summary
              </h2>
              <p className="text-primary-100 text-sm mt-1">
                {itemsCount} {itemsLabel}
              </p>
            </div>
            <div className="p-5">
              <div className="space-y-3 max-h-56 overflow-y-auto mb-5 pr-1">
                {items.map((item) => (
                  <div
                    key={item._id}
                    className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
                  >
                    <div className="w-14 h-14 rounded-lg bg-white p-1 border border-gray-100 shrink-0">
                      <img
                        alt={item.product.title}
                        className="w-full h-full object-contain"
                        src={item.product.imageCover}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {item.product.title}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {item.count} × {item.price} EGP
                      </p>
                    </div>
                    <p className="text-sm font-bold text-gray-900 shrink-0">
                      {item.count * item.price}
                    </p>
                  </div>
                ))}
              </div>

              {!isFreeShipping && (
                <div className="mb-5">
                  <p className="text-xs text-gray-600 mb-2">
                    Add <span className="font-bold">{remaining} EGP</span> more
                    for free shipping
                  </p>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary-600 rounded-full transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )}

              <hr className="border-gray-100 my-4" />
              <div className="space-y-3">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-medium">{subtotal} EGP</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span className="flex items-center gap-2">
                    <LuTruck className="text-gray-400" />
                    Shipping
                  </span>
                  <span className="font-medium">
                    {isFreeShipping && (
                      <span className="text-green-600">Free</span>
                    )}
                    {!isFreeShipping && `${shipping} EGP`}
                  </span>
                </div>
                <hr className="border-gray-100" />
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-primary-600">
                      {total}
                    </span>
                    <span className="text-sm text-gray-500 ml-1">EGP</span>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-6 bg-linear-to-r from-primary-600 to-primary-700 text-white py-4 rounded-xl font-bold hover:from-primary-700 hover:to-primary-800 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-primary-600/20 active:scale-[0.98]"
              >
                {cashSelected && <LuShoppingBag />}
                {onlineSelected && <LuShieldCheck />}
                {buttonLabels[paymentMethod]}
              </button>

              <div className="flex items-center justify-center gap-4 mt-4 py-3 border-t border-gray-100">
                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                  <LuShieldCheck className="text-green-500" />
                  <span>Secure</span>
                </div>
                <div className="w-px h-4 bg-gray-200" />
                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                  <LuTruck className="text-blue-500" />
                  <span>Fast Delivery</span>
                </div>
                <div className="w-px h-4 bg-gray-200" />
                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                  <LuPackage className="text-orange-500" />
                  <span>Easy Returns</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
