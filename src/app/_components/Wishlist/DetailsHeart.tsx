"use client";
import { FaHeart, FaRegHeart } from "react-icons/fa6";
import { useWishlist } from "@/context/WishlistContext";
import WishlistButton from "./AddTpWishlistBtn";
import RemoveWishlistButton from "./RemoveWishlistButton";

export default function DetailsHeart({ productId }: { productId: string }) {
  const { ids } = useWishlist();

  return ids.includes(productId) ? (
    <RemoveWishlistButton
      productId={productId}
      className="flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 text-sm font-medium text-red-600 transition-colors hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
    >
      <FaHeart aria-hidden="true" />
      In Wishlist
    </RemoveWishlistButton>
  ) : (
    <WishlistButton
      productId={productId}
      className="flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 transition-colors hover:border-primary-600 hover:text-primary-600"
    >
      <FaRegHeart aria-hidden="true" />
      Add to Wishlist
    </WishlistButton>
  );
}