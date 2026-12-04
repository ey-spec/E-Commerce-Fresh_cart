"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { getCartIdsAction } from "@/actions/cart.action";

type CartContextType = {
  ids: string[];
  count: number;
  addId: (id: string) => void;
  removeId: (id: string) => void;
  clearIds: () => void;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { status } = useSession();
  const [fetchedIds, setFetchedIds] = useState<string[]>([]);

  
  const ids = status === "authenticated" ? fetchedIds : [];

  useEffect(() => {
    if (status !== "authenticated") return;
    getCartIdsAction().then(setFetchedIds); 
  }, [status]);

  const addId = (id: string) => setFetchedIds((prev) => [...prev, id]);
  const removeId = (id: string) =>
    setFetchedIds((prev) => prev.filter((x) => x !== id));
  const clearIds = () => setFetchedIds([]);

  return (
    <CartContext.Provider
      value={{ ids, count: ids.length, addId, removeId, clearIds }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useWishlist must be used inside WishlistProvider");
  return ctx;
}
