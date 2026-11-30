import {cacheLife} from "next/cache";

const API_URL = "https://dummyjson.com";

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  stock: number;
  brand?: string;
  thumbnail: string;
}

export async function getProduct(id: string): Promise<Product | null> {
    'use cache'; // Enable caching for this function
    cacheLife('minutes'); // Set cache lifetime to 5 minutes

  const response = await fetch(`${API_URL}/products/${id}`, {
    signal: AbortSignal.timeout(5000), // Set a timeout of 5 seconds for the request
});
  if (response.status === 404) {
    return null
  }
  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.status}`);
  }

  return (await response.json()) as Product; 
}