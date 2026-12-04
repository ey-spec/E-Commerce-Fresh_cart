"use server";
import { getCartItems } from "@/api/services/cart.service";
import { getMyToken } from "@/utils";
import { revalidatePath } from "next/cache";

const BASE_URL = "https://ecommerce.routemisr.com/api/v1";

export async function addToCart(productId: string) {
  const token = await getMyToken();
  if (!token) return { status: "fail", message: "Please log in first" };

  try {
    const res = await fetch(`${BASE_URL}/cart`, {
      method: "POST",
      headers: { "Content-Type": "application/json", token: token as string },
      body: JSON.stringify({ productId }),
    });

    const json = await res.json();
    return res.ok
      ? json
      : {
          status: "fail",
          message: json.message ?? "Failed to add to cart",
        };
  } catch {
    return { status: "error", message: "Network error, try again" };
  }
}

export async function clearCart() {
  const token = await getMyToken();
  if (!token) return { status: "fail", message: "Please log in first" };

  try {
    const res = await fetch(`${BASE_URL}/cart`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json", token: token as string },
    });

    const json = await res.json();
    if (!res.ok) {
      return {
        status: "fail",
        message: json.message ?? "Failed to clear cart",
      };
    }
    revalidatePath("/cart");
    return { status: "success", message: "Cart cleared" };
  } catch {
    return { status: "error", message: "Network error, try again" };
  }
}

export async function removeCartItem(productId: string) {
  const token = await getMyToken();
  if (!token) return { status: "fail", message: "Please log in first" };

  try {
    const res = await fetch(`${BASE_URL}/cart/${productId}`, {
      method: "DELETE",
      headers: { token: token as string },
    });

    const json = await res.json();
    if (!res.ok) {
      return {
        status: "fail",
        message: json.message ?? "Failed to remove item",
      };
    }

    revalidatePath("/cart");
    return { status: "success", message: "Item removed from cart" };
  } catch {
    return { status: "error", message: "Network error, try again" };
  }
}

export async function updateCartItemCount(productId: string, count: number) {
  const token = await getMyToken();
  if (!token) return { status: "fail", message: "Please log in first" };

  try {
    const res = await fetch(`${BASE_URL}/cart/${productId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", token: token as string },
      body: JSON.stringify({ count: String(count) }),
    });

    const json = await res.json();
    if (!res.ok) {
      return {
        status: "fail",
        message: json.message ?? "Failed to update quantity",
      };
    }

    revalidatePath("/cart");
    return { status: "success", message: "Quantity updated" };
  } catch {
    return { status: "error", message: "Network error, try again" };
  }
}

export async function getCartIdsAction(): Promise<string[]> {
  const cart = await getCartItems();
  return cart?.data.products.map((item) => item.product._id) ?? [];
}
