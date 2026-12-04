"use client";
import { useState, type ReactNode } from "react";
import { clearCart } from "@/actions/cart.action";
import { showError, showSuccess } from "@/lib/toast";
import { useCart } from "@/context/Cart.context";

type Props = {
  className?: string;
  children?: ReactNode;
};

export default function ClearCartBtn({ className, children }: Props) {
  const [isLoading, setIsLoading] = useState(false);
  const { clearIds } = useCart();

  async function handleClearCart() {
    setIsLoading(true);
    try {
      const res = await clearCart();
      if (res.status === "success") {
        showSuccess(res.message);
        clearIds();
      } else showError(res.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleClearCart}
      disabled={isLoading}
      className={className}
    >
      {children ?? "Clear cart"}
    </button>
  );
}
