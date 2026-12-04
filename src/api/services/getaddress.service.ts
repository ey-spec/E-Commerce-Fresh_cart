import { getMyToken } from '@/utils';
import { Address } from '../types/address';
export async function getAddress(id: string): Promise<Address | null> {
  const token = await getMyToken();
  if (!token) return null;

  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/addresses/${id}`, {
      headers: { token: token as string },
      cache: "no-store",
    });
    if (!res.ok) return null;

    const json = await res.json();
    return json.data ?? null;
  } catch {
    return null;
  }
}

export async function userAddress(): Promise<Address[]> {
  const token = await getMyToken();
  if (!token) return [];

  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/addresses`, {
      headers: { token: token as string },
      cache: "no-store",
    });
    if (!res.ok) return [];

    const json = await res.json();
    return json.data ?? [];
  } catch {
    return [];
  }
}