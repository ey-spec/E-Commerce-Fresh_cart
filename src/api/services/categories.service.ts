import { Category } from "../types/category";

export async function getCategories(): Promise<Category[] | null> {
  try {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/categories", {
      cache: "force-cache",
    });

    if (!res.ok) throw new Error(`Request failed: ${res.status}`);

    const json = await res.json();
    return json.data;
  } catch (error) {
    console.error("getCategories error:", error);
    return null;
  }
}