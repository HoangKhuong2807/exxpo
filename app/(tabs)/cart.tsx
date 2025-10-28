import { useRouter } from "expo-router";
import { useMemo } from "react";
import {
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  View,
} from "react-native";

import { CartItem } from "@/components/cart-item";
import { PriceSummary } from "@/components/price-summary";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Colors } from "@/constants/theme";
import { useCart } from "@/hooks/use-cart";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function CartScreen() {
  const {
    items,
    updateQuantity,
    removeItem,
    clearCart,
    totalItems,
    totalPrice,
    isEmpty,
  } = useCart();
  const colorScheme = useColorScheme();
  const router = useRouter();

  const accent = Colors[colorScheme ?? "light"].tint;

  const header = useMemo(() => {
    if (isEmpty) {
      return null;
    }

    return (
      <ThemedView style={styles.header}>
        <ThemedText type="title">Your Cart</ThemedText>
        <Pressable accessibilityRole="button" onPress={clearCart}>
          <ThemedText
            lightColor={accent}
            darkColor={accent}
            type="defaultSemiBold"
          >
            Clear cart
          </ThemedText>
        </Pressable>
      </ThemedView>
    );
  }, [accent, clearCart, isEmpty]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={items}
        keyExtractor={(item) => String(item.product.id)}
        renderItem={({ item }) => (
          <CartItem
            item={item}
            onDecrease={() =>
              updateQuantity(item.product.id, item.quantity - 1)
            }
            onIncrease={() =>
              updateQuantity(item.product.id, item.quantity + 1)
            }
            onRemove={() => removeItem(item.product.id)}
          />
        )}
        ListHeaderComponent={header}
        ListFooterComponent={
          isEmpty ? (
            <View style={styles.emptyState}>
              <ThemedText type="title">Your cart is empty :</ThemedText>
              <ThemedText
                style={styles.emptySubtitle}
                lightColor="#6f6f6f"
                darkColor="#c7c7c7"
              >
                Browse the catalogue to add your first item.
              </ThemedText>
              <Pressable
                style={[styles.browseButton, { backgroundColor: accent }]}
                onPress={() => router.push("/")}
              >
                <ThemedText
                  type="defaultSemiBold"
                  lightColor="#fff"
                  darkColor="#fff"
                >
                  Go shopping
                </ThemedText>
              </Pressable>
            </View>
          ) : (
            <PriceSummary totalItems={totalItems} totalPrice={totalPrice} />
          )
        }
        contentContainerStyle={
          isEmpty ? styles.emptyListContent : styles.listContent
        }
      />
      {/* assist banner removed per request */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 24,
  },
  emptyListContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingBottom: 24,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  emptyState: {
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 24,
    paddingTop: 120,
  },
  emptySubtitle: {
    textAlign: "center",
  },
  browseButton: {
    borderRadius: 999,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  assistBanner: {
    // removed
  },
});
