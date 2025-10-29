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
        <ThemedText type="title">🛒 Giỏ Hàng Của Bạn</ThemedText>
        <Pressable accessibilityRole="button" onPress={clearCart}>
          <ThemedText
            lightColor={accent}
            darkColor={accent}
            type="defaultSemiBold"
          >
            🗑️ Xóa tất cả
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
              <ThemedText type="title">🛒 Giỏ hàng trống</ThemedText>
              <ThemedText
                style={styles.emptySubtitle}
                lightColor="#6b7280"
                darkColor="#9ca3af"
              >
                Hãy duyệt danh mục để thêm sản phẩm đầu tiên của bạn.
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
                  🛍️ Đi mua sắm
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
    paddingBottom: 32,
  },
  emptyListContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingBottom: 32,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 32,
    paddingBottom: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  emptyState: {
    alignItems: "center",
    gap: 20,
    paddingHorizontal: 32,
    paddingTop: 120,
  },
  emptySubtitle: {
    textAlign: "center",
    fontSize: 16,
    lineHeight: 24,
  },
  browseButton: {
    borderRadius: 25,
    paddingHorizontal: 32,
    paddingVertical: 16,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
  },
  assistBanner: {
    // removed
  },
});
