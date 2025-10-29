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
                🗑️ Xóa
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
    padding: 20,
    marginHorizontal: 20,
    marginVertical: 12,
    borderRadius: 20,
    gap: 20,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
    borderWidth: 1,
    borderColor: "#f1f5f9",
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 16,
    backgroundColor: "#f8fafc",
  },
  details: {
    flex: 1,
    gap: 8,
  },
  metaText: {
    fontSize: 14,
    fontWeight: '500',
  },
  quantityRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 16,
  },
  quantityControls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    backgroundColor: "#f8fafc",
    borderRadius: 25,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  quantityButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ffffff",
    elevation: 1,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
  },
  priceColumn: {
    alignItems: "flex-end",
    gap: 8,
  },
  removeText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
