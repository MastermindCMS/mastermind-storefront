export interface Product {
  id: string;
  slug: string;
  title: string;
  description: string;
  price: string;
  badge: string;
  category: string;
  image: string;
}

export interface ProductDetails extends Product {
  details: string[];
}
