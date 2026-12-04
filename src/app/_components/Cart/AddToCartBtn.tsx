"use client";
import { useState, type ReactNode } from "react";
import { addToCart } from "@/actions/cart.action";
import { showError, showSuccess } from "@/lib/toast";
import { useCart } from "@/context/Cart.context";

type Props = {
  className?: string;
  children?: ReactNode;
  productId: string;
  disabled?: boolean;
};

export default function AddToCartBtn({
  productId,
  className,
  children,
  disabled,
}: Props) {
  const [isLoading, setIsLoading] = useState(false);
  const { addId } = useCart();

  async function handleAddToCart() {
    setIsLoading(true);
    try {
      const res = await addToCart(productId);
      if (res.status === "success") {
        showSuccess(res.message);
        addId(productId);
      } else showError(res.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleAddToCart}
      disabled={isLoading || disabled}
      className={className}
    >
      {children ?? "Add to cart"}
    </button>
  );
}
