import { Suspense } from "react";
import Link from "next/link";
import { getCartItems } from "@/api/services/cart.service";
import { LuArrowLeft, LuReceiptText } from "react-icons/lu";
import CheckoutForm from "../_components/CheckoutForm";

async function CheckoutContent() {
  const cart = await getCartItems();
  const items = cart?.data?.products ?? [];

  if (items.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center">
        <p className="text-gray-600 mb-4">Your cart is empty.</p>
        <Link
          href="/products"
          className="inline-block bg-primary-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-primary-700 transition"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return <CheckoutForm cart={cart} />;
}

export default function Checkout() {
  return (
    <div className="bg-linear-to-b from-gray-50 to-white min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link className="hover:text-primary-600 transition" href="/">
              Home
            </Link>
            <span className="text-gray-300">/</span>
            <Link className="hover:text-primary-600 transition" href="/cart">
              Cart
            </Link>
            <span className="text-gray-300">/</span>
            <span className="text-gray-900 font-medium">Checkout</span>
          </nav>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <span className="bg-linear-to-br from-primary-600 to-primary-700 text-white w-12 h-12 rounded-xl flex items-center justify-center shadow-lg shadow-primary-600/20">
                  <LuReceiptText />
                </span>
                Complete Your Order
              </h1>
              <p className="text-gray-500 mt-2">
                Review your items and complete your purchase
              </p>
            </div>
            <Link
              className="text-primary-600 hover:text-primary-700 font-medium flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-primary-50 transition-all"
              href="/cart"
            >
              <LuArrowLeft />
              Back to Cart
            </Link>
          </div>
        </div>

        <Suspense
          fallback={
            <div className="py-20 text-center text-gray-500">
              Loading checkout...
            </div>
          }
        >
          <CheckoutContent />
        </Suspense>
      </div>
    </div>
  );
}
