import { Image } from "expo-image";
import { memo } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useFavorites } from "@/hooks/use-favorites";
import type { Product } from "@/types/product";
import { ThemedText } from "./themed-text";
import { ThemedView } from "./themed-view";

type ProductCardProps = {
  product: Product;
  onPress: () => void;
  onAddToCart: () => void;
  quantityInCart?: number;
};

function ProductCardComponent({
  product,
  onPress,
  onAddToCart,
  quantityInCart = 0,
}: ProductCardProps) {
  const colorScheme = useColorScheme();
  const accent = Colors[colorScheme ?? "light"].tint;
  const { toggleFavorite, isFavorite } = useFavorites();
  const favorite = isFavorite(product.id);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.wrapper, pressed && styles.pressed]}
    >
      <ThemedView style={styles.card}>
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          contentFit="cover"
          transition={200}
        />
        <View style={styles.infoRow}>
          <ThemedText numberOfLines={2} type="subtitle" style={styles.title}>
            {product.title}
          </ThemedText>
          <ThemedText
            type="title"
            style={styles.price}
          >{`$${product.price.toFixed(2)}`}</ThemedText>
        </View>
        <ThemedText
          numberOfLines={2}
          style={styles.description}
          lightColor="#6b6b6b"
          darkColor="#b0b0b0"
        >
          {product.description}
        </ThemedText>
        <View style={styles.footerRow}>
          <ThemedText
            style={styles.rating}
            lightColor="#707070"
            darkColor="#c7c7c7"
          >
            {`⭐ ${product.rating.rate.toFixed(1)} (${product.rating.count})`}
          </ThemedText>

          <View style={styles.actionsRow}>
            <Pressable
              accessibilityRole="button"
              onPress={(event) => {
                event.stopPropagation();
                onAddToCart();
              }}
              style={({ pressed }) => [
                styles.ctaButton,
                { backgroundColor: accent },
                pressed && styles.ctaPressed,
              ]}
            >
              <ThemedText
                type="defaultSemiBold"
                lightColor="#fff"
                darkColor="#fff"
              >
                {quantityInCart > 0
                  ? `➕ Thêm (${quantityInCart})`
                  : "🛒 Thêm vào giỏ"}
              </ThemedText>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              onPress={(e) => {
                e.stopPropagation();
                toggleFavorite(product.id);
              }}
              style={({ pressed }) => [
                styles.favoriteButton,
                pressed && styles.favoritePressed,
              ]}
            >
              <ThemedText
                lightColor={accent}
                darkColor={accent}
                type="defaultSemiBold"
              >
                {favorite ? "❤️" : "🤍"}
              </ThemedText>
            </Pressable>
          </View>
        </View>
      </ThemedView>
    </Pressable>
  );
}

export const ProductCard = memo(ProductCardComponent);

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: 20,
    marginVertical: 12,
  },
  pressed: {
    opacity: 0.95,
    transform: [{ scale: 0.98 }],
  },
  card: {
    borderRadius: 20,
    padding: 20,
    gap: 16,
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    borderWidth: 1,
    borderColor: "#f1f5f9",
  },
  image: {
    width: "100%",
    height: 180,
    borderRadius: 16,
    backgroundColor: "#f8fafc",
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 16,
  },
  title: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    lineHeight: 24,
  },
  price: {
    minWidth: 90,
    textAlign: "right",
    fontSize: 20,
    fontWeight: '700',
    color: "#059669",
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    color: "#6b7280",
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
  },
  rating: {
    fontSize: 13,
    fontWeight: '500',
    color: "#f59e0b",
  },
  ctaButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  ctaPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.95 }],
  },
  actionsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  favoriteButton: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: "#f8fafc",
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  favoritePressed: {
    opacity: 0.8,
    transform: [{ scale: 0.95 }],
  },
});
