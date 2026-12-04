"use server";
import { getMyToken } from "@/utils";
import { addressSchemaType } from "@/schemas/address.schema";
import { revalidatePath } from "next/cache";

export async function addAddress(values: addressSchemaType) {
  const token = await getMyToken();
  if (!token) {
    return { status: "fail", message: "Login first" };
  }

  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/addresses`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        token: token as string,
      },
      body: JSON.stringify(values),
    });

    const json = await res.json();
    if (!res.ok) {
      return {
        status: "fail",
        message: json.message ?? "Could not add address",
      };
    }

    revalidatePath("/profile/addresses");
    return { status: "success", message: json.message };
  } catch {
    return { status: "error", message: "Network error, try again" };
  }
}

export async function removeAddress(id: string) {
  const token = await getMyToken();
  if (!token) {
    return { status: "fail", message: "Login first" };
  }

  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/addresses/${id}`, {
      method: "DELETE",
      headers: { token: token as string },
    });

    const json = await res.json();
    if (!res.ok) {
      return {
        status: "fail",
        message: json.message ?? "Could not remove address",
      };
    }

    revalidatePath("/profile/addresses");
    return { status: "success", message: json.message };
  } catch {
    return { status: "error", message: "Network error, try again" };
  }
}
