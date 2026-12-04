// _components/Wishlist/CardHeart.tsx
"use client";
import { FaHeart, FaRegHeart } from "react-icons/fa6";
import { useWishlist } from "@/context/WishlistContext";
import WishlistButton from "./AddTpWishlistBtn";
import RemoveWishlistButton from "./RemoveWishlistButton";

export default function CardHeart({ productId }: { productId: string }) {
  const { ids } = useWishlist();

  return ids.includes(productId) ? (
    <RemoveWishlistButton
      productId={productId}
      className="flex size-8 items-center justify-center rounded-full bg-white text-red-500 shadow-sm"
    >
      <FaHeart />
    </RemoveWishlistButton>
  ) : (
    <WishlistButton
      productId={productId}
      className="flex size-8 items-center justify-center rounded-full bg-white text-gray-600 shadow-sm transition-colors hover:text-red-500"
    >
      <FaRegHeart />
    </WishlistButton>
  );
}