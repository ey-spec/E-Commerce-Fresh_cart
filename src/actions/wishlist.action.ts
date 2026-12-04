"use server";
import { getWishlist } from "@/api/services/wishlist.service";
import { getMyToken } from "@/utils";
import { revalidatePath } from "next/cache";

const BASE_URL = "https://ecommerce.routemisr.com/api/v1";

export async function addToWishlist(productId: string) {
  const token = await getMyToken();
  if (!token) return { status: "fail", message: "Please log in first" };

  try {
    const res = await fetch(`${BASE_URL}/wishlist`, {
      method: "POST",
      headers: { "Content-Type": "application/json", token: token as string },
      body: JSON.stringify({ productId }),
    });

    const json = await res.json();
    return res.ok
      ? json
      : {
          status: "fail",
          message: json.message ?? "Failed to add to wishlist",
        };
  } catch {
    return { status: "error", message: "Network error, try again" };
  }
}

export async function removeFromWishlist(productId: string) {
  const token = await getMyToken();
  if (!token) return { status: "fail", message: "Please log in first" };

  try {
    const res = await fetch(`${BASE_URL}/wishlist/${productId}`, {
      method: "DELETE",
      headers: { token: token as string },
    });
    const json = await res.json();

    if (!res.ok) {
      return { status: "fail", message: json.message ?? "Failed to remove" };
    }

    revalidatePath("/wishlist");
    return json;
  } catch {
    return { status: "error", message: "Network error, try again" };
  }
}

export async function getWishlistIdsAction(): Promise<string[]> {
  const wishlist = await getWishlist();
  return wishlist?.data.map((p) => p._id) ?? [];
}
