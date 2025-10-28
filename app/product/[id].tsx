import { Image } from "expo-image";
import { useLocalSearchParams } from "expo-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Colors } from "@/constants/theme";
import { useCart } from "@/hooks/use-cart";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useProducts } from "@/hooks/use-products";
import type { Product } from "@/types/product";

export default function ProductDetailScreen() {
  const params = useLocalSearchParams<{ id: string }>();
  const productId = Number(params.id);
  const colorScheme = useColorScheme();
  const accent = Colors[colorScheme ?? "light"].tint;
  const { addItem, updateQuantity, getQuantity } = useCart();
  const { products, getProductById } = useProducts();
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const quantityInCart = getQuantity(productId);

  useEffect(() => {
    if (!Number.isFinite(productId)) {
      setError("Invalid product id");
      setIsLoading(false);
      return;
    }

    const fromList = products.find((item) => item.id === productId);
    if (fromList) {
      setProduct(fromList);
      setIsLoading(false);
      return;
    }

    let isMounted = true;
    setIsLoading(true);
    getProductById(productId)
      .then((data) => {
        if (isMounted) {
          setProduct(data);
        }
      })
      .catch((err: unknown) => {
        if (isMounted) {
          setError(err instanceof Error ? err.message : "Something went wrong");
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [getProductById, productId, products]);

  const handleAddToCart = useCallback(() => {
    if (!product) {
      return;
    }

    if (quantityInCart === 0) {
      addItem(product, 1);
    } else {
      updateQuantity(product.id, quantityInCart + 1);
    }
  }, [addItem, product, quantityInCart, updateQuantity]);

  const callouts = useMemo(() => {
    if (!product) {
      return [];
    }

    return [
      { label: "Category", value: product.category },
      {
        label: "Rating",
        value: `⭐ ${product.rating.rate.toFixed(1)} (${product.rating.count})`,
      },
      { label: "Product ID", value: `#${product.id}` },
    ];
  }, [product]);

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={accent} />
      </View>
    );
  }

  if (error || !product) {
    return (
      <View style={styles.centered}>
        <ThemedText type="subtitle">
          {error ?? "Product unavailable"}
        </ThemedText>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <ThemedView style={styles.card}>
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          contentFit="contain"
          transition={200}
        />
        <ThemedText type="title" style={styles.title}>
          {product.title}
        </ThemedText>
        <ThemedText
          type="defaultSemiBold"
          style={styles.price}
        >{`$${product.price.toFixed(2)}`}</ThemedText>
        <ThemedText
          lightColor="#656565"
          darkColor="#c7c7c7"
          style={styles.description}
        >
          {product.description}
        </ThemedText>
        <View style={styles.callouts}>
          {callouts.map((info) => (
            <ThemedView key={info.label} style={styles.calloutPill}>
              <ThemedText type="defaultSemiBold">{info.label}</ThemedText>
              <ThemedText lightColor="#6b6b6b" darkColor="#cfcfcf">
                {info.value}
              </ThemedText>
            </ThemedView>
          ))}
        </View>
        <Pressable
          onPress={handleAddToCart}
          style={({ pressed }) => [
            styles.ctaButton,
            { backgroundColor: accent, opacity: pressed ? 0.85 : 1 },
          ]}
        >
          <ThemedText type="defaultSemiBold" lightColor="#fff" darkColor="#fff">
            {quantityInCart > 0
              ? `In Cart (${quantityInCart}) • Add One More`
              : "Add to Cart"}
          </ThemedText>
        </Pressable>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  container: {
    padding: 24,
  },
  card: {
    gap: 16,
    borderRadius: 24,
    padding: 24,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
  },
  image: {
    width: "100%",
    height: 240,
    borderRadius: 16,
    backgroundColor: "#f4f4f4",
  },
  title: {
    textAlign: "center",
  },
  price: {
    fontSize: 24,
    textAlign: "center",
  },
  description: {
    lineHeight: 22,
  },
  callouts: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    justifyContent: "center",
  },
  calloutPill: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 999,
    gap: 4,
  },
  ctaButton: {
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: "center",
  },
});
