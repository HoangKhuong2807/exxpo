import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Alert } from "react-native";

import type { Product } from "@/types/product";

const PRODUCT_ENDPOINT = "https://fakestoreapi.com/products";
const STORAGE_KEY_PRODUCTS = "products_list_v1";
const productCache = new Map<number, Product>();
let listCache: Product[] | null = null;

async function fetchProductsFromApi(): Promise<Product[]> {
  const response = await fetch(PRODUCT_ENDPOINT);

  if (!response.ok) {
    throw new Error("Unable to load products");
  }

  const payload: Product[] = await response.json();
  payload.forEach((item) => {
    productCache.set(item.id, item);
  });
  listCache = payload;
  try {
    await AsyncStorage.setItem(STORAGE_KEY_PRODUCTS, JSON.stringify(payload));
  } catch (e) {
    console.warn("Failed to persist products to storage", e);
  }
  return payload;
}

async function fetchProductById(id: number): Promise<Product> {
  if (productCache.has(id)) {
    return productCache.get(id)!;
  }

  const response = await fetch(`${PRODUCT_ENDPOINT}/${id}`);

  if (!response.ok) {
    throw new Error("Unable to load product");
  }

  const payload: Product = await response.json();
  productCache.set(payload.id, payload);
  return payload;
}

export function useProducts() {
  const [products, setProducts] = useState<Product[]>(() => listCache ?? []);
  const [isLoading, setIsLoading] = useState<boolean>(!listCache);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const lastAttemptRef = useRef<number>(0);

  const loadProducts = useCallback(async () => {
    try {
      if (!listCache) {
        setIsLoading(true);
      }
      setError(null);
      const now = Date.now();
      lastAttemptRef.current = now;
      const data = await fetchProductsFromApi();
      if (lastAttemptRef.current === now) {
        setProducts(data);
      }
    } catch (err) {
      console.error("Failed to load products", err);
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const refresh = useCallback(async () => {
    try {
      setIsRefreshing(true);
      await loadProducts();
    } finally {
      setIsRefreshing(false);
    }
  }, [loadProducts]);

  useEffect(() => {
    let mounted = true;

    async function hydrateThenLoad() {
      if (listCache) {
        setIsLoading(false);
        return;
      }

      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY_PRODUCTS);
        if (raw && mounted) {
          const parsed: Product[] = JSON.parse(raw);
          parsed.forEach((p) => productCache.set(p.id, p));
          listCache = parsed;
          setProducts(parsed);
          setIsLoading(false);
          return;
        }
      } catch (e) {
        console.warn("Failed to read cached products", e);
      }

      // no cache found, fetch from network
      loadProducts().catch(() => {
        Alert.alert(
          "Something went wrong",
          "Unable to fetch products. Pull to retry."
        );
      });
    }

    hydrateThenLoad();

    return () => {
      mounted = false;
    };
  }, [loadProducts]);

  const sortedProducts = useMemo(() => {
    return [...products].sort((a, b) => a.title.localeCompare(b.title));
  }, [products]);

  return {
    products: sortedProducts,
    isLoading,
    isRefreshing,
    error,
    refresh,
    getProductById: fetchProductById,
  };
}

export async function preloadProducts() {
  if (!listCache) {
    await fetchProductsFromApi();
  }
}
