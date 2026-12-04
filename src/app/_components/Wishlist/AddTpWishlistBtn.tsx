"use client";
import { addToWishlist } from "@/actions/wishlist.action";
import { useWishlist } from "@/context/WishlistContext";
import { showError, showSuccess } from "@/lib/toast";
import type { ReactNode } from "react";
import { FaHeart } from "react-icons/fa6";

type Props = {
  className?: string;
  children?: ReactNode;
  productId: string;
};

export default function WishlistButton({
  productId,
  className,
  children,
}: Props) {
  const { addId } = useWishlist(); 

  async function handleAddToWishlist() {
    const res = await addToWishlist(productId);
    if (res.status === "success") {
      showSuccess(res.message);
      addId(productId);
    } else {
      showError(res.message);
    }
  }

  return (
    <button type="button" onClick={handleAddToWishlist} className={className}>
      {children ?? <FaHeart />}
    </button>
  );
}
