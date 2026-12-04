"use server";

import { checkoutSchemaType } from "@/schemas/checkout.schema";
import { getMyToken } from "@/utils";

export async function onlinePayment(
  cartId: string,
  formValues: checkoutSchemaType,
  url: string = process.env.NEXTAUTH_URL!,
) {
  const token = await getMyToken();
  if (!token) {
    throw new Error("Login First");
  }
  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=${url}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json", token: token },
      body: JSON.stringify({ shippingAddress: formValues }),
    },
  );
  const data = await res.json();
  return data;
}
export async function cashOrder(
  cartId: string,
  formValues: checkoutSchemaType,
  
) {
  const token = await getMyToken();
  if (!token) {
    throw new Error("Login First");
  }
  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/orders/${cartId}`,
    {
      method:"POST",
      headers: { "Content-Type": "application/json", token: token },
      body: JSON.stringify({ shippingAddress: formValues }),
    },
  );
  const data = await res.json();
  return data;
}
