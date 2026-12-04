export interface Brand {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

export interface ProductCategory {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

export interface Subcategory {
  _id: string;
  name: string;
  slug: string;
  category: string;
}

export interface Product {
  _id: string;
  id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  quantity: number;
  sold: number;
  ratingsAverage: number;
  ratingsQuantity: number;
  imageCover: string;
  images: string[];
  brand: Brand;
  category: ProductCategory;
  subcategory: Subcategory[];
  createdAt: string;
  updatedAt: string;
  priceAfterDiscount?: number;
}

export interface Review {
  _id: string;
  review: string;
  rating: number;
  product: string;
  user: {
    _id: string;
    name: string;
  };
  createdAt: string;
}

export interface ProductDetails extends Product {
  reviews: Review[];
  __v: number;
}
