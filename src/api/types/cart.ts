import type { Brand, ProductCategory, Subcategory } from "./product";

export interface CartProduct {
  _id: string;
  id: string;
  title: string;
  quantity: number;
  imageCover: string;
  ratingsAverage: number;
  brand: Brand;
  category: ProductCategory;
  subcategory: Subcategory[];
}

export interface CartItem {
  _id: string;
  count: number;
  price: number;
  product: CartProduct;
}

export interface CartData {
  _id: string;
  cartOwner: string;
  products: CartItem[];
  totalCartPrice: number;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface CartResponse {
  status: string;
  numOfCartItems: number;
  cartId: string;
  data: CartData;
}