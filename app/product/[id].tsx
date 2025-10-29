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
      { label: "Danh mục", value: product.category },
      {
        label: "Đánh giá",
        value: `⭐ ${product.rating.rate.toFixed(1)} (${product.rating.count})`,
      },
      { label: "Mã sản phẩm", value: `#${product.id}` },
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
          ❌ {error ?? "Sản phẩm không khả dụng"}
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
              ? `🛒 Trong giỏ (${quantityInCart}) • Thêm 1 nữa`
              : "🛒 Thêm vào giỏ"}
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
    padding: 32,
  },
  container: {
    padding: 24,
  },
  card: {
    gap: 24,
    borderRadius: 28,
    padding: 28,
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 16,
    borderWidth: 1,
    borderColor: "#f1f5f9",
  },
  image: {
    width: "100%",
    height: 280,
    borderRadius: 20,
    backgroundColor: "#f8fafc",
  },
  title: {
    textAlign: "center",
    fontSize: 24,
    fontWeight: '700',
    lineHeight: 32,
  },
  price: {
    fontSize: 28,
    textAlign: "center",
    fontWeight: '800',
    color: "#059669",
  },
  description: {
    lineHeight: 26,
    fontSize: 16,
    textAlign: "center",
  },
  callouts: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
    justifyContent: "center",
  },
  calloutPill: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    gap: 6,
    backgroundColor: "#f8fafc",
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  ctaButton: {
    borderRadius: 25,
    paddingVertical: 18,
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
  },
});
