import { Brand, BrandsResponse } from "../types/brands";

export async function getBrands(): Promise<Brand[] | null> {
  try {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/brands", {
      cache: "force-cache",
    });

    if (!res.ok) throw new Error(`Request failed: ${res.status}`);

    const json: BrandsResponse = await res.json();
    return json.data;
  } catch (error) {
    console.error("getBrands error:", error);
    return null;
  }
}

export async function getBrand(id: string): Promise<Brand | null> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/brands/${id}`,
      { cache: "force-cache" },
    );
    if (!res.ok) throw new Error(`Request failed: ${res.status}`);
    const json = await res.json();
    return json.data;
  } catch (error) {
    console.error("getBrand error:", error);
    return null;
  }
}