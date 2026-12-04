import { getMyToken } from '@/utils';

export async function myOrders(userId: string) {
  const token = await getMyToken();
  if (!token) {
    throw new Error("Login First");
  }
  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`,
    {
      
      headers: { token: token },
       cache: "no-store",
      
    },
  );
  const data = await res.json();
  return data;
}
