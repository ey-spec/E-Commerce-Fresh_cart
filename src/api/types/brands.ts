export type Brand = {
  _id: string;
  name: string;
  slug: string;
  image: string;
  createdAt: string;
  updatedAt: string;
};

export type Metadata = {
  currentPage: number;
  numberOfPages: number;
  limit: number;
  nextPage: number;
};

export type BrandsResponse = {
  results: number;
  metadata: Metadata;
  data: Brand[];
};