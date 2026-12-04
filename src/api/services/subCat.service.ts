import { SubCategory } from "../types/subcategory";

export async function getSubCategories(
  categoryId: string,
): Promise<SubCategory[] | null> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/categories/${categoryId}/subcategories`,
      { cache: "force-cache" },
    );

    if (!res.ok) throw new Error(`Request failed: ${res.status}`);

    const json = await res.json();
    return json.data;
  } catch (error) {
    console.error("getSubCategories error:", error);
    return null;
  }
}

export async function getSubCategory(id: string): Promise<SubCategory | null> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/subcategories/${id}`,
      { cache: "force-cache" },
    );
    if (!res.ok) throw new Error(`Request failed: ${res.status}`);
    const json = await res.json();
    return json.data;
  } catch (error) {
    console.error("getSubCategory error:", error);
    return null;
  }
}