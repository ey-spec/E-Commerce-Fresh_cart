"use client";
import { useState } from "react";
import {
  FaBox,
  FaCalendarDays,
  FaChevronDown,
  FaClock,
  FaHashtag,
  FaLocationDot,
  FaMoneyBill,
  FaPhone,
  FaReceipt,
} from "react-icons/fa6";
import type { Order } from "@/api/types/order";

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function getItemsLabel(count: number) {
  if (count === 1) {
    return "item";
  }
  return "items";
}

function getStatus(order: Order) {
  if (order.isDelivered) {
    return { label: "Delivered", box: "bg-green-100", text: "text-green-600" };
  }
  return { label: "Processing", box: "bg-amber-100", text: "text-amber-600" };
}

export default function OrdersList({ orders }: { orders: Order[] }) {
  const [openId, setOpenId] = useState<string | null>(null);

  function toggle(id: string) {
    if (openId === id) {
      setOpenId(null);
    } else {
      setOpenId(id);
    }
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => {
        const isOpen = openId === order._id;
        const status = getStatus(order);
        const items = order.cartItems;
        const subtotal = order.totalOrderPrice - order.shippingPrice;

        return (
          <div
            key={order._id}
            className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
              isOpen
                ? "border-primary-200 shadow-lg shadow-primary-100/50"
                : "border-gray-100 shadow-sm hover:shadow-md hover:border-gray-200"
            }`}
          >
            {/* Top part */}
            <div className="p-5 sm:p-6">
              <div className="flex gap-5">
                <div className="relative shrink-0">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-linear-to-br from-gray-50 to-white border border-gray-100 p-2.5 overflow-hidden">
                    <img
                      alt={items[0].product.title}
                      className="w-full h-full object-contain"
                      src={items[0].product.imageCover}
                    />
                  </div>
                  {items.length > 1 && (
                    <div className="absolute -top-2 -right-2 w-7 h-7 bg-gray-900 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-lg">
                      +{items.length - 1}
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <div
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg mb-2 ${status.box}`}
                      >
                        <FaClock className={`text-xs ${status.text}`} />
                        <span className={`text-xs font-semibold ${status.text}`}>
                          {status.label}
                        </span>
                      </div>
                      <h3 className="font-bold text-gray-900 text-lg flex items-center gap-2">
                        <FaHashtag className="text-xs text-gray-400" />
                        {order.id}
                      </h3>
                    </div>
                    <div className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center bg-gray-100">
                      <FaMoneyBill className="text-gray-600" />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 mb-4">
                    <span className="flex items-center gap-1.5">
                      <FaCalendarDays className="text-xs text-gray-400" />
                      {formatDate(order.createdAt)}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                    <span className="flex items-center gap-1.5">
                      <FaBox className="text-xs text-gray-400" />
                      {items.length} {getItemsLabel(items.length)}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                    <span className="flex items-center gap-1.5">
                      <FaLocationDot className="text-xs text-gray-400" />
                      {order.shippingAddress.city}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <span className="text-2xl font-bold text-gray-900">
                        {order.totalOrderPrice}
                      </span>
                      <span className="text-sm font-medium text-gray-400 ml-1">
                        EGP
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggle(order._id)}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                        isOpen
                          ? "bg-primary-600 text-white shadow-lg shadow-primary-600/25"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {isOpen ? "Hide" : "Details"}
                      <FaChevronDown
                        className={`text-xs transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Details part */}
            {isOpen && (
              <div className="border-t border-gray-100 bg-gray-50/50">
                <div className="p-5 sm:p-6">
                  <h4 className="font-semibold text-gray-900 text-sm flex items-center gap-2 mb-4">
                    <span className="w-6 h-6 rounded-lg bg-primary-100 flex items-center justify-center">
                      <FaReceipt className="text-xs text-primary-600" />
                    </span>
                    Order Items
                  </h4>

                  <div className="space-y-3">
                    {items.map((item) => (
                      <div
                        key={item._id}
                        className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100"
                      >
                        <div className="w-16 h-16 rounded-xl bg-gray-50 p-2 shrink-0">
                          <img
                            alt={item.product.title}
                            className="w-full h-full object-contain"
                            src={item.product.imageCover}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gray-900 truncate">
                            {item.product.title}
                          </p>
                          <p className="text-sm text-gray-500 mt-1">
                            <span className="font-medium text-gray-700">
                              {item.count}
                            </span>{" "}
                            × {item.price} EGP
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-lg font-bold text-gray-900">
                            {item.count * item.price}
                          </p>
                          <p className="text-xs text-gray-400">EGP</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 sm:pb-6 grid sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-white rounded-xl border border-gray-100">
                    <h4 className="font-semibold text-gray-900 text-sm flex items-center gap-2 mb-3">
                      <span className="w-6 h-6 rounded-lg bg-blue-100 flex items-center justify-center">
                        <FaLocationDot className="text-xs text-blue-600" />
                      </span>
                      Delivery Address
                    </h4>
                    <div className="space-y-2">
                      <p className="font-medium text-gray-900">
                        {order.shippingAddress.city}
                      </p>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {order.shippingAddress.details}
                      </p>
                      <p className="text-sm text-gray-600 flex items-center gap-2 pt-1">
                        <FaPhone className="text-xs text-gray-400" />
                        {order.shippingAddress.phone}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-amber-100 border border-amber-200">
                    <h4 className="font-semibold text-gray-900 text-sm flex items-center gap-2 mb-3">
                      <span className="w-6 h-6 rounded-lg bg-amber-500 flex items-center justify-center">
                        <FaClock className="text-xs text-white" />
                      </span>
                      Order Summary
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between text-gray-600">
                        <span>Subtotal</span>
                        <span className="font-medium">{subtotal} EGP</span>
                      </div>
                      <div className="flex justify-between text-gray-600">
                        <span>Shipping</span>
                        <span className="font-medium">
                          {order.shippingPrice === 0
                            ? "Free"
                            : `${order.shippingPrice} EGP`}
                        </span>
                      </div>
                      <hr className="border-gray-200/50 my-2" />
                      <div className="flex justify-between pt-1">
                        <span className="font-semibold text-gray-900">Total</span>
                        <span className="font-bold text-lg text-gray-900">
                          {order.totalOrderPrice} EGP
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}