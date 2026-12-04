import type { CartResponse } from "../types/cart";
import { getMyToken } from "@/utils";

export async function getCartItems(): Promise<CartResponse | null> {
  const token = await getMyToken();
  if (!token) return null;

  try {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
      headers: { token: token as string },
      cache: "no-store",
    });

    const json: CartResponse = await res.json();
    return res.ok ? json : null;
  } catch {
    return null;
  }
}