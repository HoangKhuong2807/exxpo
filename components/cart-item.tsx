import { Image } from "expo-image";
import { Pressable, StyleSheet, View } from "react-native";

import { Colors } from "@/constants/theme";
import type { CartLine } from "@/context/cart-context";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { ThemedText } from "./themed-text";
import { ThemedView } from "./themed-view";

type CartItemProps = {
  item: CartLine;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
};

export function CartItem({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}: CartItemProps) {
  const colorScheme = useColorScheme();
  const accent = Colors[colorScheme ?? "light"].tint;
  const chipBackground = colorScheme === "dark" ? "#2f2f2f" : "#f1f1f1";
  const { product, quantity } = item;

  return (
    <ThemedView style={styles.container}>
      <Image
        source={{ uri: product.image }}
        style={styles.image}
        contentFit="cover"
        transition={200}
      />
      <View style={styles.details}>
        <ThemedText numberOfLines={2} type="subtitle">
          {product.title}
        </ThemedText>
        <ThemedText
          lightColor="#6f6f6f"
          darkColor="#cfcfcf"
          style={styles.metaText}
        >
          {`$${product.price.toFixed(2)} • ${product.category}`}
        </ThemedText>
        <View style={styles.quantityRow}>
          <View
            style={[
              styles.quantityControls,
              { backgroundColor: chipBackground },
            ]}
          >
            <Pressable
              style={styles.quantityButton}
              onPress={onDecrease}
              accessibilityLabel="Decrease quantity"
            >
              <ThemedText type="title">-</ThemedText>
            </Pressable>
            <ThemedText type="defaultSemiBold">{quantity}</ThemedText>
            <Pressable
              style={styles.quantityButton}
              onPress={onIncrease}
              accessibilityLabel="Increase quantity"
            >
              <ThemedText type="title">+</ThemedText>
            </Pressable>
          </View>
          <View style={styles.priceColumn}>
            <ThemedText type="defaultSemiBold">{`$${(
              product.price * quantity
            ).toFixed(2)}`}</ThemedText>
            <Pressable onPress={onRemove} accessibilityRole="button">
              <ThemedText
                lightColor={accent}
                darkColor={accent}
                style={styles.removeText}
              >
                Remove
              </ThemedText>
            </Pressable>
          </View>
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 16,
    gap: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: "#f4f4f4",
  },
  details: {
    flex: 1,
    gap: 6,
  },
  metaText: {
    fontSize: 13,
  },
  quantityRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
  },
  quantityControls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#f1f1f1",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  quantityButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  priceColumn: {
    alignItems: "flex-end",
    gap: 4,
  },
  removeText: {
    fontSize: 13,
  },
});
