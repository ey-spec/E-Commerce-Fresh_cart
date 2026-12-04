"use client";
import { SessionProvider } from "next-auth/react";
import { WishlistProvider } from "@/context/WishlistContext";
import { CartProvider } from "@/context/Cart.context";

export default function MyProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionProvider>
      <WishlistProvider>
        <CartProvider>{children}</CartProvider>
      </WishlistProvider>
    </SessionProvider>
  );
}
