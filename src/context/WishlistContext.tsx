"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { getWishlistIdsAction } from "@/actions/wishlist.action";

type WishlistContextType = {
  ids: string[];
  count: number;
  addId: (id: string) => void;
  removeId: (id: string) => void;
};

const WishlistContext = createContext<WishlistContextType | null>(null);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const { status } = useSession();
  const [fetchedIds, setFetchedIds] = useState<string[]>([]);

  
  const ids = status === "authenticated" ? fetchedIds : [];

  useEffect(() => {
    if (status !== "authenticated") return;
    getWishlistIdsAction().then(setFetchedIds); 
  }, [status]);

  const addId = (id: string) => setFetchedIds((prev) => [...prev, id]);
  const removeId = (id: string) =>
    setFetchedIds((prev) => prev.filter((x) => x !== id));

  return (
    <WishlistContext.Provider
      value={{ ids, count: ids.length, addId, removeId }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used inside WishlistProvider");
  return ctx;
}
