export interface NamedEntity {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

export interface WishlistProduct {
  _id: string;
  id: string;
  title: string;
  slug: string;
  description: string;
  imageCover: string;
  images: string[];
  price: number;
  quantity: number;
  sold: number;
  ratingsAverage: number;
  ratingsQuantity: number;
  brand: NamedEntity;
  category: NamedEntity;
  subcategory: { _id: string; name: string; slug: string; category: string }[];
  createdAt: string;
  updatedAt: string;
}

export interface WishlistResponse {
  status: string;
  count: number;
  data: WishlistProduct[];
}
