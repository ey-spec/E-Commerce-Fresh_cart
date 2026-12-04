"use client";
import { useState } from "react";
import { FaTrash } from "react-icons/fa6";
import { toast } from "react-toastify";
import { removeFromWishlist } from "@/actions/wishlist.action";
import { showError, showSuccess } from "@/lib/toast";
import { useWishlist } from "@/context/WishlistContext";

export default function RemoveWishlistButton({
  productId,
  className,
  children,
}: {
  productId: string,
  className?: string;
  children?: React.ReactNode;
}) {
  const [loading, setLoading] = useState(false);
  const { removeId } = useWishlist();

  async function handleRemove() {
    setLoading(true);
    try {
      const res = await removeFromWishlist(productId);
      if (res.status === "success") {
        showSuccess(res.message);
        removeId(productId);
      } else showError(res.message);
    } catch {
      showError("Something went wrong, try again");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleRemove}
      disabled={loading}
      title="Remove"
      className={
        className ??
        "w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 transition-all hover:text-red-500 hover:border-red-200 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
      }
    >
      {children ?? <FaTrash className="text-sm" />}
    </button>
  );
}
