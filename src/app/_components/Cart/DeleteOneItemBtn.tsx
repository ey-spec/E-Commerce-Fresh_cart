"use client";
import { useState, type ReactNode } from "react";
import { removeCartItem } from "@/actions/cart.action";
import { showError, showSuccess } from "@/lib/toast";
import { useCart } from "@/context/Cart.context";
type Props = {
  className?: string;
  children?: ReactNode;
  productId: string;
};

export default function DeleteOneItemBtn({
  className,
  children,
  productId,
}: Props) {
  const [isLoading, setIsLoading] = useState(false);
  const { removeId } = useCart();

  async function handleDeleteOneItem() {
    setIsLoading(true);
    try {
      const res = await removeCartItem(productId);
      if (res.status === "success") {
        showSuccess(res.message);
        removeId(productId);
      } else showError(res.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleDeleteOneItem}
      disabled={isLoading}
      className={className}
    >
      {children ?? "Remove"}
    </button>
  );
}
