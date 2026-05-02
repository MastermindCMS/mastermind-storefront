import { useQuery } from "@tanstack/react-query";
import { featuredProducts } from "@/features/products/product-mocks";
import type { Product, ProductDetails } from "@/features/products/product-types";

export const featuredProductsQueryKey = ["products", "featured"] as const;

export async function getProducts(): Promise<Product[]> {
  throw new Error("Product REST API is not implemented yet.");
}

export async function getProductBySlug(_slug: string): Promise<ProductDetails | null> {
  throw new Error("Product details REST API is not implemented yet.");
}

export async function searchProducts(_query: string): Promise<Product[]> {
  throw new Error("Product search REST API is not implemented yet.");
}

export async function getFeaturedProductsTemplate(): Promise<Product[]> {
  return Promise.resolve(featuredProducts);
}

export function useFeaturedProductsQuery() {
  return useQuery({
    queryKey: featuredProductsQueryKey,
    queryFn: getFeaturedProductsTemplate,
    initialData: featuredProducts,
    staleTime: Number.POSITIVE_INFINITY,
  });
}
