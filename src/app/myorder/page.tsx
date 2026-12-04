import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { FaBox, FaBagShopping } from "react-icons/fa6";
import { authOptions } from "@/lib/auth";
import { myOrders } from "@/api/services/myorders.service";
import type { Order } from "@/api/types/order";
import OrdersList from "../_components/OrdersList";
import {
  FaTruck,
  FaUndoAlt,
  FaShieldAlt,
  FaHeadset,
} from "react-icons/fa";
export default async function MyOrder() {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/login");
  }

  const res = await myOrders(session.id);

  const orders: Order[] = res.data ?? res;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link className="hover:text-primary-600 transition" href="/">
            Home
          </Link>
          <span className="text-gray-300">/</span>
          <span className="text-gray-900 font-medium">My Orders</span>
        </nav>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-lg shadow-primary-500/25">
              <FaBox className="text-2xl text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                My Orders
              </h1>
              <p className="text-gray-500 text-sm mt-0.5">
                Track and manage your {orders.length} orders
              </p>
            </div>
          </div>

          <Link
            className="self-start sm:self-auto text-primary-600 hover:text-primary-700 font-medium flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-primary-50 transition-all text-sm"
            href="/"
          >
            <FaBagShopping className="text-xs" />
            Continue Shopping
          </Link>
        </div>
      </div>

      <OrdersList orders={orders} />
      <section className="mt-10 bg-green-50 border-t border-green-100">
        <div className="container  mx-auto px-4 py-6 bg-primary-50">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-100">
                <FaTruck className="text-lg text-primary-600" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-900">Free Shipping</h4>
                <p className="text-xs text-gray-500">On orders over 500 EGP</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-100">
                <FaUndoAlt className="text-lg text-primary-600" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-900">Easy Returns</h4>
                <p className="text-xs text-gray-500">14-day return policy</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-100">
                <FaShieldAlt className="text-lg text-primary-600" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-900">Secure Payment</h4>
                <p className="text-xs text-gray-500">100% secure checkout</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-100">
                <FaHeadset className="text-lg text-primary-600" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-900">24/7 Support</h4>
                <p className="text-xs text-gray-500">Contact us anytime</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}