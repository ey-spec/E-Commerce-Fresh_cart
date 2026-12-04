"use client";
import Link from "next/link";
import { FaCartShopping } from "react-icons/fa6";
import { Check } from "lucide-react";
import { useCart } from "@/context/Cart.context";
import AddToCartBtn from "../Cart/AddToCartBtn";


export default function WishlistCartAction({ productId }: { productId: string }) {
  const { ids } = useCart();

  if (ids.includes(productId)) {
    return (
      <Link
        href="/cart"
        className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all"
      >
        <Check size={12} className="text-green-600" />
        <span className="md:hidden lg:inline">View Cart</span>
      </Link>
    );
  }

  return (
    <AddToCartBtn
      productId={productId}
      className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all bg-primary-600 text-white enabled:hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-60"
    >
      <FaCartShopping className="text-xs" />
      <span className="md:hidden lg:inline">Add to Cart</span>
    </AddToCartBtn>
  );
}