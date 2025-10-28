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
                  ? `Add More (${quantityInCart})`
                  : "Add to Cart"}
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
                {favorite ? "♥" : "♡"}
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
    marginHorizontal: 16,
    marginVertical: 8,
  },
  pressed: {
    opacity: 0.9,
  },
  card: {
    borderRadius: 16,
    padding: 16,
    gap: 12,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
  },
  image: {
    width: "100%",
    height: 160,
    borderRadius: 12,
    backgroundColor: "#f4f4f4",
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12,
  },
  title: {
    flex: 1,
  },
  price: {
    minWidth: 80,
    textAlign: "right",
  },
  description: {
    fontSize: 13,
    lineHeight: 18,
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  rating: {
    fontSize: 12,
  },
  ctaButton: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
  },
  ctaPressed: {
    opacity: 0.85,
  },
  actionsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  favoriteButton: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 8,
  },
  favoritePressed: {
    opacity: 0.85,
  },
});
