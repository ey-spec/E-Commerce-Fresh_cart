"use client";
import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { updateCartItemCount } from "@/actions/cart.action";
import { showError } from "@/lib/toast";

type Props = {
  productId: string;
  count: number;
};

export default function QuantityStepper({ productId, count }: Props) {
  const [isLoading, setIsLoading] = useState(false);

  async function handleChange(newCount: number) {
    setIsLoading(true);
    try {
      const res = await updateCartItemCount(productId, newCount);
      if (res.status !== "success") showError(res.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex items-center bg-gray-50 rounded-xl p-1 border border-gray-200">
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={isLoading || count <= 1}
        onClick={() => handleChange(count - 1)}
        className="h-8 w-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-gray-500 transition-all enabled:hover:text-gray-700 enabled:hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none"
      >
        <Minus size={12} />
      </button>

      <span className="w-12 text-center font-bold text-gray-900">{count}</span>

      <button
        type="button"
        aria-label="Increase quantity"
        disabled={isLoading}
        onClick={() => handleChange(count + 1)}
        className="h-8 w-8 rounded-lg bg-primary-600 shadow-sm shadow-primary-600/30 flex items-center justify-center text-white transition-all enabled:hover:bg-primary-700 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <Plus size={12} />
      </button>
    </div>
  );
}